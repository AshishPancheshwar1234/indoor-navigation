package com.navigation.indoornavigation.controller;

import org.springframework.web.bind.annotation.*;
import java.util.List;
import com.navigation.indoornavigation.entity.Path;
import com.navigation.indoornavigation.service.PathService;

@RestController
@RequestMapping("/api/paths")
@CrossOrigin
public class PathController {

    private final PathService service;

    public PathController(PathService service) {
        this.service = service;
    }

    @PostMapping
    public Path save(@RequestBody Path path) {
        return service.save(path);
    }

    @GetMapping
    public List<Path> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public Path getById(@PathVariable Long id) {
        return service.getById(id);
    }
}
