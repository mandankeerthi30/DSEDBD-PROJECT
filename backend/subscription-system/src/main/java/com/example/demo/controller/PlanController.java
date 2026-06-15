package com.example.demo.controller;

import com.example.demo.entity.Plan;
import com.example.demo.service.PlanService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/plans")
@CrossOrigin(origins = "*")
public class PlanController {

    @Autowired
    private PlanService service;

    @GetMapping
    public List<Plan> getPlans() {
        return service.getAllPlans();
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping
    public Plan addPlan(@RequestBody Plan plan) {
        return service.savePlan(plan);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/{id}")
    public Plan updatePlan(
            @PathVariable int id,
            @RequestBody Plan plan) {

        return service.updatePlan(id, plan);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}")
    public String deletePlan(@PathVariable int id) {
        service.deletePlan(id);
        return "Plan Deleted Successfully";
    }
}