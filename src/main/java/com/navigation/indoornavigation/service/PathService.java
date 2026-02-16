package com.navigation.indoornavigation.service;

import org.springframework.stereotype.Service;
import java.util.List;
import com.navigation.indoornavigation.entity.Path;
import com.navigation.indoornavigation.repository.PathRepository;

@Service
public class PathService {

    private final PathRepository repository;

    public PathService(PathRepository repository) {
        this.repository = repository;
    }

    public Path save(Path path) {
        return repository.save(path);
    }

    public List<Path> getAll() {
        return repository.findAll();
    }

    public Path getById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Path not found"));
    }
}
