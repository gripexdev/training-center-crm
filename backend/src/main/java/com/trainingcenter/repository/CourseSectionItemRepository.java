package com.trainingcenter.repository;

import com.trainingcenter.entity.CourseSectionItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface CourseSectionItemRepository extends JpaRepository<CourseSectionItem, Long> {
    List<CourseSectionItem> findBySectionIdOrderByDisplayOrderAscIdAsc(Long sectionId);
}
