package com.polling.app.dto;

import java.time.LocalDateTime;
import java.util.List;

public class PollResponse {

    private Long id;
    private String question;
    private Long createdBy;
    private LocalDateTime createdAt;
    private List<OptionResponse> options;
    private Boolean hasVoted;

    public PollResponse() {
    }

    public PollResponse(Long id, String question, Long createdBy, LocalDateTime createdAt,
            List<OptionResponse> options, Boolean hasVoted) {
        this.id = id;
        this.question = question;
        this.createdBy = createdBy;
        this.createdAt = createdAt;
        this.options = options;
        this.hasVoted = hasVoted;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getQuestion() {
        return question;
    }

    public void setQuestion(String question) {
        this.question = question;
    }

    public Long getCreatedBy() {
        return createdBy;
    }

    public void setCreatedBy(Long createdBy) {
        this.createdBy = createdBy;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public List<OptionResponse> getOptions() {
        return options;
    }

    public void setOptions(List<OptionResponse> options) {
        this.options = options;
    }

    public Boolean getHasVoted() {
        return hasVoted;
    }

    public void setHasVoted(Boolean hasVoted) {
        this.hasVoted = hasVoted;
    }
}
