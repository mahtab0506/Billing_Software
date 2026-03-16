package com.mahtab.billingsoftware.service;

import com.mahtab.billingsoftware.io.UserRequest;
import com.mahtab.billingsoftware.io.UserResponse;

import java.util.List;

public interface UserService {

    UserResponse createUser(UserRequest request);

    String getUserRole(String email);

    List<UserResponse> readUsers();

    void deleteUser(String id);
}
