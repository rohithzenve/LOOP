package com.example.Ott.service;
import com.example.Ott.dto.FuzzyResult;
import com.example.Ott.dto.SearchFilters;
import com.example.Ott.dto.SearchResponse;
import com.example.Ott.entity.Movie;
import com.example.Ott.repository.SearchRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Set;

@Service
@Transactional(readOnly = true)
public class SearchService {

    private static final int MAX_PAGE_SIZE = 50;
    private static final int MAX_SUGGESTIONS = 8;
    private static final int MAX_WORDS = 6;

    private final SearchRepository repository;

    public SearchService(SearchRepository repository) {
        this.repository = repository;
    }


    private record Scored(Movie movie, int score) {
    }


    public SearchResponse search(String q, String genre, String language, String type,
                                 Integer yearFrom, Integer yearTo,
                                 String sort, int page, int size) {
        int safePage = Math.max(page, 0);
        int safeSize = Math.min(Math.max(size, 1), MAX_PAGE_SIZE);

        String fullQuery = clean(q);
        String[] words = splitWords(fullQuery);
        String genreText = clean(genre);
        String languageText = clean(language);
        String typeText = clean(type);
        int from = yearFrom == null ? 0 : yearFrom;
        int to = yearTo == null ? 9999 : yearTo;


        List<Scored> found = new ArrayList<>();
        for (Movie movie : repository.findAllMovies()) {
            if (!passesFilters(movie, genreText, languageText, typeText, from, to)) {
                continue;
            }
            int score = relevance(movie, fullQuery, words);
            if (score >= 0) {
                found.add(new Scored(movie, score));
            }
        }

    
        found.sort(comparatorFor(sort, words.length > 0));


        int total = found.size();
        int totalPages = (int) Math.ceil(total / (double) safeSize);
        int fromIndex = Math.min(safePage * safeSize, total);
        int toIndex = Math.min(fromIndex + safeSize, total);
        List<Movie> results = found.subList(fromIndex, toIndex).stream().map(Scored::movie).toList();

        return new SearchResponse(total, totalPages, safePage, safeSize, results);
    }

   
    private int relevance(Movie movie, String fullQuery, String[] words) {
        if (words.length == 0) {
            return 0;   
        }
        String title = lower(movie.getTitle());
        String director = lower(movie.getDirector());
        String cast = lower(movie.getCast());
        String genres = lower(movie.getGenres());

        int score = 0;
    
        if (title.equals(fullQuery)) {
            score += 100;
        } else if (title.startsWith(fullQuery)) {
            score += 60;
        } else if (title.contains(fullQuery)) {
            score += 40;
        }
    
        for (String word : words) {
            if ((" " + title).contains(" " + word)) {
                score += 10;         
            } else if (title.contains(word)) {
                score += 6;           
            } else if (director.contains(word)) {
                score += 4;
            } else if (cast.contains(word)) {
                score += 3;
            } else if (genres.contains(word)) {
                score += 2;
            } else {
                return -1;           
            }
        }
        return score;
    }

    private boolean passesFilters(Movie movie, String genre, String language, String type, int from, int to) {
        int year = yearOf(movie);
        return lower(movie.getGenres()).contains(genre)
                && lower(movie.getLanguage()).contains(language)
                && lower(movie.getContentType()).contains(type)
                && year >= from && year <= to;
    }

    private Comparator<Scored> comparatorFor(String sort, boolean hasText) {
        String name = (sort == null || sort.isBlank())
                ? (hasText ? "relevance" : "year")
                : sort.toLowerCase(Locale.ROOT);

        Comparator<Scored> byTitle = Comparator.comparing((Scored s) -> lower(s.movie().getTitle()));
        Comparator<Scored> newestFirst = Comparator.comparingInt((Scored s) -> yearOf(s.movie())).reversed();
        Comparator<Scored> oldestFirst = Comparator.comparingInt((Scored s) -> yearOf(s.movie()));

        switch (name) {
            case "title":
                return byTitle;
            case "oldest":
                return oldestFirst.thenComparing(byTitle);
            case "relevance":
                return Comparator.comparingInt(Scored::score).reversed().thenComparing(newestFirst).thenComparing(byTitle);
            default:
                return newestFirst.thenComparing(byTitle);
        }
    }


    public List<FuzzyResult> fuzzy(String q, int percent, int size) {
        String text = normalize(q);
        if (text.length() < 2) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Type at least 2 characters");
        }
        int minPercent = Math.min(Math.max(percent, 1), 100);
        int safeSize = Math.min(Math.max(size, 1), MAX_PAGE_SIZE);
        int wordCount = text.split(" ").length;

        List<FuzzyResult> found = new ArrayList<>();
        for (Movie movie : repository.findAllMovies()) {
            int best = bestSimilarity(text, wordCount, normalize(movie.getTitle()));
            if (best >= minPercent) {
                found.add(new FuzzyResult(movie, best));
            }
        }

        found.sort(Comparator.comparingInt(FuzzyResult::matchPercent).reversed()
                .thenComparing((FuzzyResult r) -> lower(r.movie().getTitle())));

        return found.size() > safeSize ? new ArrayList<>(found.subList(0, safeSize)) : found;
    }

    private int bestSimilarity(String text, int wordCount, String title) {
        if (title.isEmpty()) {
            return 0;
        }
        int best = similarity(text, title);

        String[] titleWords = title.split(" ");
        for (int start = 0; start + wordCount <= titleWords.length; start++) {
            String group = String.join(" ", Arrays.copyOfRange(titleWords, start, start + wordCount));
            best = Math.max(best, similarity(text, group));
        }
        return best;
    }

    private int similarity(String a, String b) {
        int longest = Math.max(a.length(), b.length());
        if (longest == 0) {
            return 100;
        }
        int edits = editDistance(a, b);
        return (int) Math.round((1.0 - (double) edits / longest) * 100);
    }

    private int editDistance(String a, String b) {
        int[] previous = new int[b.length() + 1];
        int[] current = new int[b.length() + 1];

        for (int j = 0; j <= b.length(); j++) {
            previous[j] = j;
        }
        for (int i = 1; i <= a.length(); i++) {
            current[0] = i;
            for (int j = 1; j <= b.length(); j++) {
                int replaceCost = a.charAt(i - 1) == b.charAt(j - 1) ? 0 : 1;
                int insert = current[j - 1] + 1;
                int delete = previous[j] + 1;
                int replace = previous[j - 1] + replaceCost;
                current[j] = Math.min(Math.min(insert, delete), replace);
            }
            int[] swap = previous;
            previous = current;
            current = swap;
        }
        return previous[b.length()];
    }

    private String normalize(String text) {
        if (text == null) {
            return "";
        }
        return text.toLowerCase(Locale.ROOT)
                .replaceAll("[^\\p{L}\\p{N}\\s]", "")
                .replaceAll("\\s+", " ")
                .trim();
    }

    public List<Movie> latest(String by, int size) {
        int safeSize = Math.min(Math.max(size, 1), MAX_PAGE_SIZE);
        Pageable pageable = PageRequest.of(0, safeSize);
        if ("year".equalsIgnoreCase(by)) {
            return repository.findLatestByYear(pageable);
        }
        return repository.findLatestAdded(pageable);
    }

    public Movie getById(Integer id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Movie not found: " + id));
    }


    public SearchResponse startsWith(String prefix, int page, int size) {
        String text = clean(prefix);
        if (text.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Give a letter, for example start=a");
        }
        int safePage = Math.max(page, 0);
        int safeSize = Math.min(Math.max(size, 1), MAX_PAGE_SIZE);
        Pageable pageable = PageRequest.of(safePage, safeSize, Sort.by(Sort.Direction.ASC, "title"));

        Page<Movie> result = repository.findByTitleStart(text, pageable);
        return new SearchResponse(result.getTotalElements(), result.getTotalPages(),
                safePage, safeSize, result.getContent());
    }


    public List<String> suggestions(String q) {
        String text = clean(q);
        if (text.isEmpty()) {
            return List.of();
        }
        List<String> startsWithText = new ArrayList<>();
        List<String> containsText = new ArrayList<>();
        Set<String> seen = new HashSet<>();

        for (Movie movie : repository.findAllMovies()) {
            String title = movie.getTitle();
            if (title == null) {
                continue;
            }
            String low = title.toLowerCase(Locale.ROOT);
            if (!seen.add(low)) {
                continue;  
            }
            if (low.startsWith(text)) {
                startsWithText.add(title);
            } else if (low.contains(text)) {
                containsText.add(title);
            }
        }
        startsWithText.sort(String.CASE_INSENSITIVE_ORDER);
        containsText.sort(String.CASE_INSENSITIVE_ORDER);
        startsWithText.addAll(containsText);

        if (startsWithText.size() > MAX_SUGGESTIONS) {
            return new ArrayList<>(startsWithText.subList(0, MAX_SUGGESTIONS));
        }
        return startsWithText;
    }


    public SearchFilters filters() {
        return new SearchFilters(
                splitAndSort(repository.findDistinctGenres()),
                splitAndSort(repository.findDistinctLanguages()),
                repository.findDistinctContentTypes());
    }


    private String clean(String text) {
        return text == null ? "" : text.trim().toLowerCase(Locale.ROOT);
    }


    private String lower(String text) {
        return text == null ? "" : text.toLowerCase(Locale.ROOT);
    }

    private int yearOf(Movie movie) {
        return movie.getYear() == null ? 0 : movie.getYear();
    }

    private String[] splitWords(String text) {
        if (text.isEmpty()) {
            return new String[0];
        }
        String[] words = text.split("\\s+");
        return words.length > MAX_WORDS ? Arrays.copyOf(words, MAX_WORDS) : words;
    }

    private List<String> splitAndSort(List<String> rows) {
        return rows.stream()
                .flatMap(row -> Arrays.stream(row.split("[,/|]")))
                .map(String::trim)
                .filter(word -> !word.isEmpty())
                .distinct()
                .sorted(String.CASE_INSENSITIVE_ORDER)
                .toList();
    }
}
