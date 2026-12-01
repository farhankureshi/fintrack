package com.financetracker.dto;

import java.time.LocalDate;

import com.financetracker.model.TransactionType;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

public record TransactionRequest(
        @NotNull(message = "Type is required") TransactionType type,
        @NotBlank(message = "Category is required") String category,
        @NotNull(message = "Amount is required") @Positive(message = "Amount must be greater than 0") Double amount,
        @NotNull(message = "Date is required") LocalDate date,
        @Size(max = 200, message = "Notes can be at most 200 characters") String notes) {
}
