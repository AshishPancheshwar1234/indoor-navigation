package com.navigation.indoornavigation.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.navigation.indoornavigation.entity.Path;

public interface PathRepository extends JpaRepository<Path, Long> {
}
