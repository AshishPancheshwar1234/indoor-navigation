package com.navigation.indoornavigation.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Path {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String pathName;

    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String coordinatesJson;
}
