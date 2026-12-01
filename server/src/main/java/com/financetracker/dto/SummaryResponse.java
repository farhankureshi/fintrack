package com.financetracker.dto;

import java.util.List;
import java.util.Map;

public record SummaryResponse(
        double totalIncome,
        double totalExpense,
        double balance,
        Map<String, Double> expenseByCategory,
        List<MonthlyStat> monthly) {
}
