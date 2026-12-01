package com.financetracker.service;

import java.time.LocalDate;
import java.time.YearMonth;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.financetracker.dto.MonthlyStat;
import com.financetracker.dto.SummaryResponse;
import com.financetracker.dto.TransactionRequest;
import com.financetracker.model.Transaction;
import com.financetracker.model.TransactionType;
import com.financetracker.repository.TransactionRepository;

@Service
public class TransactionService {

    private final TransactionRepository repository;

    public TransactionService(TransactionRepository repository) {
        this.repository = repository;
    }

    public Transaction add(String userId, TransactionRequest request) {
        String notes = request.notes() == null ? "" : request.notes().trim();
        return repository.save(new Transaction(userId, request.type(), request.category().trim(),
                request.amount(), request.date(), notes));
    }

    public List<Transaction> find(String userId, TransactionType type, String category,
                                  LocalDate from, LocalDate to) {
        return repository.findByUserIdOrderByDateDesc(userId).stream()
                .filter(t -> type == null || t.getType() == type)
                .filter(t -> category == null || category.isBlank() || t.getCategory().equalsIgnoreCase(category))
                .filter(t -> from == null || !t.getDate().isBefore(from))
                .filter(t -> to == null || !t.getDate().isAfter(to))
                .toList();
    }

    public void delete(String userId, String id) {
        Transaction transaction = repository.findByIdAndUserId(id, userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Transaction not found"));
        repository.delete(transaction);
    }

    public SummaryResponse summarize(List<Transaction> transactions) {
        double income = 0;
        double expense = 0;
        Map<String, Double> byCategory = new LinkedHashMap<>();
        Map<String, double[]> byMonth = new TreeMap<>(); // [0]=income, [1]=expense

        for (Transaction t : transactions) {
            double[] month = byMonth.computeIfAbsent(YearMonth.from(t.getDate()).toString(), k -> new double[2]);
            if (t.getType() == TransactionType.INCOME) {
                income += t.getAmount();
                month[0] += t.getAmount();
            } else {
                expense += t.getAmount();
                month[1] += t.getAmount();
                byCategory.merge(t.getCategory(), t.getAmount(), Double::sum);
            }
        }

        byCategory.replaceAll((k, v) -> round(v));
        List<MonthlyStat> monthly = byMonth.entrySet().stream()
                .map(e -> new MonthlyStat(e.getKey(), round(e.getValue()[0]), round(e.getValue()[1])))
                .toList();

        return new SummaryResponse(round(income), round(expense), round(income - expense), byCategory, monthly);
    }

    private double round(double value) {
        return Math.round(value * 100.0) / 100.0;
    }
}
