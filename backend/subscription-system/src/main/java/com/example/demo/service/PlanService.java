package com.example.demo.service;

import com.example.demo.entity.Plan;
import com.example.demo.repository.PlanRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PlanService {

    @Autowired
    private PlanRepository repo;

    public List<Plan> getAllPlans() {
        return repo.findAll();
    }

    public Plan savePlan(Plan plan) {
        return repo.save(plan);
    }

    public Plan updatePlan(int id, Plan plan) {
        plan.setPlanId(id);
        return repo.save(plan);
    }

    public void deletePlan(int id) {
        repo.deleteById(id);
    }
}