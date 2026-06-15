package com.example.demo.controller;

import com.example.demo.entity.Subscription;
import com.example.demo.service.SubscriptionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/subscriptions")
@CrossOrigin(origins = "*")
public class SubscriptionController {

    @Autowired
    private SubscriptionService service;

    // Admin: view all subscriptions
    @GetMapping
    public List<Subscription> getAllSubscriptions() {
        return service.getAllSubscriptions();
    }

    // User: view own subscriptions
    @GetMapping("/user/{userId}")
    public List<Subscription> getByUser(@PathVariable Integer userId) {
        return service.getSubscriptionsByUser(userId);
    }

    // Subscribe to a plan
    @PostMapping
    public Subscription create(@RequestBody Subscription subscription) {
        return service.createSubscription(subscription);
    }

    // Update subscription (admin)
    @PutMapping("/{id}")
    public Subscription update(@PathVariable Integer id, @RequestBody Subscription subscription) {
        return service.updateSubscription(id, subscription);
    }

    // Change plan
    @PutMapping("/{id}/change-plan")
    public Subscription changePlan(@PathVariable Integer id, @RequestBody Map<String, Integer> body) {
        return service.changePlan(id, body.get("planId"));
    }

    // Cancel subscription
    @PutMapping("/{id}/cancel")
    public Subscription cancel(@PathVariable Integer id) {
        return service.cancelSubscription(id);
    }

    // Delete subscription (admin)
    @DeleteMapping("/{id}")
    public String delete(@PathVariable Integer id) {
        service.deleteSubscription(id);
        return "Subscription Deleted Successfully";
    }
}