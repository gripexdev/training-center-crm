package com.trainingcenter.repository;

import com.trainingcenter.entity.Notification;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {

    Page<Notification> findAll(Pageable pageable);

    Page<Notification> findByUserId(Long userId, Pageable pageable);

    Page<Notification> findByRelatedEntityTypeAndRelatedEntityId(String relatedEntityType, Long relatedEntityId, Pageable pageable);

    @Query("SELECT n FROM Notification n WHERE n.userId = :userId AND LOWER(n.title) LIKE LOWER(CONCAT('%', :search, '%')) ORDER BY n.createdAt DESC")
    Page<Notification> searchByUser(@Param("userId") Long userId, @Param("search") String search, Pageable pageable);

    @Query("SELECT n FROM Notification n WHERE n.read = :isRead ORDER BY n.createdAt DESC")
    Page<Notification> findByIsReadOrderByCreatedAtDesc(@Param("isRead") boolean isRead, Pageable pageable);

    @Query("SELECT n FROM Notification n WHERE LOWER(n.title) LIKE LOWER(CONCAT('%', :search, '%')) OR LOWER(n.message) LIKE LOWER(CONCAT('%', :search, '%'))")
    Page<Notification> search(@Param("search") String search, Pageable pageable);
}