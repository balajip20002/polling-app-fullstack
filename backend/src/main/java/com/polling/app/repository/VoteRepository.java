package com.polling.app.repository;

import com.polling.app.model.Vote;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface VoteRepository extends JpaRepository<Vote, Long> {
    Boolean existsByUserIdAndPollId(Long userId, Long pollId);
    List<Vote> findByPollId(Long pollId);
}
