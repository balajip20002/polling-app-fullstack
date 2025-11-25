package com.polling.app.service;

import com.polling.app.dto.OptionResponse;
import com.polling.app.dto.PollRequest;
import com.polling.app.dto.PollResponse;
import com.polling.app.dto.VoteRequest;
import com.polling.app.model.Option;
import com.polling.app.model.Poll;
import com.polling.app.model.User;
import com.polling.app.model.Vote;
import com.polling.app.repository.OptionRepository;
import com.polling.app.repository.PollRepository;
import com.polling.app.repository.UserRepository;
import com.polling.app.repository.VoteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class PollService {

    @Autowired
    private PollRepository pollRepository;

    @Autowired
    private OptionRepository optionRepository;

    @Autowired
    private VoteRepository voteRepository;

    @Autowired
    private UserRepository userRepository;

    @Transactional
    public PollResponse createPoll(PollRequest pollRequest) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Poll poll = new Poll();
        poll.setQuestion(pollRequest.getQuestion());
        poll.setCreatedBy(user.getId());

        for (String optionText : pollRequest.getOptions()) {
            Option option = new Option();
            option.setOptionText(optionText);
            poll.addOption(option);
        }

        Poll savedPoll = pollRepository.save(poll);
        return convertToPollResponse(savedPoll, user.getId());
    }

    public List<PollResponse> getAllPolls() {
        Long userId = getCurrentUserId();
        return pollRepository.findAllByOrderByCreatedAtDesc().stream()
                .map(poll -> convertToPollResponse(poll, userId))
                .collect(Collectors.toList());
    }

    public PollResponse getPollById(Long pollId) {
        Long userId = getCurrentUserId();
        Poll poll = pollRepository.findById(pollId)
                .orElseThrow(() -> new RuntimeException("Poll not found"));
        return convertToPollResponse(poll, userId);
    }

    @Transactional
    public PollResponse vote(Long pollId, VoteRequest voteRequest) {
        Long userId = getCurrentUserId();

        // Check if user has already voted
        if (voteRepository.existsByUserIdAndPollId(userId, pollId)) {
            throw new RuntimeException("You have already voted on this poll");
        }

        Option option = optionRepository.findById(voteRequest.getOptionId())
                .orElseThrow(() -> new RuntimeException("Option not found"));

        if (!option.getPoll().getId().equals(pollId)) {
            throw new RuntimeException("Option does not belong to this poll");
        }

        Vote vote = new Vote();
        vote.setUserId(userId);
        vote.setOption(option);
        vote.setPollId(pollId);

        voteRepository.save(vote);

        Poll poll = pollRepository.findById(pollId)
                .orElseThrow(() -> new RuntimeException("Poll not found"));

        return convertToPollResponse(poll, userId);
    }

    public PollResponse getResults(Long pollId) {
        Long userId = getCurrentUserId();
        Poll poll = pollRepository.findById(pollId)
                .orElseThrow(() -> new RuntimeException("Poll not found"));
        return convertToPollResponse(poll, userId);
    }

    private PollResponse convertToPollResponse(Poll poll, Long userId) {
        List<OptionResponse> optionResponses = poll.getOptions().stream()
                .map(option -> {
                    int voteCount = option.getVotes().size();
                    return new OptionResponse(option.getId(), option.getOptionText(), voteCount);
                })
                .collect(Collectors.toList());

        boolean hasVoted = voteRepository.existsByUserIdAndPollId(userId, poll.getId());

        return new PollResponse(
                poll.getId(),
                poll.getQuestion(),
                poll.getCreatedBy(),
                poll.getCreatedAt(),
                optionResponses,
                hasVoted);
    }

    private Long getCurrentUserId() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"))
                .getId();
    }
}
