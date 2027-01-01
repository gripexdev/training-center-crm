package com.trainingcenter.repository;

import com.trainingcenter.entity.Report;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface ReportRepository extends JpaRepository<Report, Long> {

    Page<Report> findAll(Pageable pageable);

    @Query("SELECT r FROM Report r WHERE LOWER(r.title) LIKE LOWER(CONCAT('%', :search, '%')) OR LOWER(r.category) LIKE LOWER(CONCAT('%', :search, '%')) OR LOWER(r.format) LIKE LOWER(CONCAT('%', :search, '%'))")
    Page<Report> search(@Param("search") String search, Pageable pageable);
}