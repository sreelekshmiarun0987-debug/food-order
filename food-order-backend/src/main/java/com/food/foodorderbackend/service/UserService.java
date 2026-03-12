package com.food.foodorderbackend.service;

import com.food.foodorderbackend.entity.User;
import com.food.foodorderbackend.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public User register(User user){

        return userRepository.save(user);

    }

    public boolean login(String username,String password){

        User user=userRepository.findByUsername(username);

        if(user!=null && user.getPassword().equals(password)){
            return true;
        }

        return false;

    }

}