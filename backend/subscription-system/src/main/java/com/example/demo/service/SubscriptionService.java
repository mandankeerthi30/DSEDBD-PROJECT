package com.example.demo.service;

import com.example.demo.entity.Subscription;
import com.example.demo.repository.SubscriptionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class SubscriptionService {

    @Autowired
    private SubscriptionRepository repo;

    public List<Subscription> getAllSubscriptions() {
        return repo.findAll();
    }

    public List<Subscription> getSubscriptionsByUser(Integer userId) {
        return repo.findByUserId(userId);
    }

    public Subscription createSubscription(Subscription sub) {
        sub.setStartDate(LocalDate.now());
        sub.setEndDate(LocalDate.now().plusDays(30));
        sub.setStatus("ACTIVE");
        return repo.save(sub);
    }

    public Subscription updateSubscription(Integer id, Subscription sub) {
        sub.setSubscriptionId(id);
        return repo.save(sub);
    }

    public Subscription changePlan(Integer subscriptionId, Integer newPlanId) {
        Subscription sub = repo.findById(subscriptionId)
                .orElseThrow(() -> new RuntimeException("Subscription not found"));

        sub.setPlanId(newPlanId);
        sub.setStartDate(LocalDate.now());
        sub.setEndDate(LocalDate.now().plusDays(30));
        sub.setStatus("ACTIVE");

        return repo.save(sub);
    }

    public Subscription cancelSubscription(Integer subscriptionId) {
        Subscription sub = repo.findById(subscriptionId)
                .orElseThrow(() -> new RuntimeException("Subscription not found"));

        sub.setStatus("CANCELLED");
        return repo.save(sub);
    }

    public void deleteSubscription(Integer id) {
        repo.deleteById(id);
    }
}