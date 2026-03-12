package com.food.foodorderbackend.controller;

import com.food.foodorderbackend.entity.User;
import com.food.foodorderbackend.service.UserService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins="http://localhost:4200")
public class UserController {

    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public User register(@RequestBody User user){

        return userService.register(user);

    }

    @PostMapping("/login")
    public String login(@RequestBody User user){

        boolean valid=userService.login(user.getUsername(),user.getPassword());

        if(valid){

            return "SUCCESS";

        }

        return "INVALID";

    }
}