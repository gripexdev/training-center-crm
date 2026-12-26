package com.trainingcenter.repository;

import com.trainingcenter.entity.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {

    List<Notification> findByUserId(Long userId);

    List<Notification> findByRelatedEntityTypeAndRelatedEntityId(String relatedEntityType, Long relatedEntityId);

    @Query("SELECT n FROM Notification n WHERE n.read = ?1 ORDER BY n.createdAt DESC")
    List<Notification> findByIsReadOrderByCreatedAtDesc(boolean isRead);
}