<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Auth\AuthenticationException;

class AuthServices
{
    public function register(array $data)
    {
        $user = User::create([
            'name' => $data['name'],
            'email' => $data['email'],
            'password' => $data['password'],
        ]);

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'user' => $user,
            'token' => $token,
        ]);
    }

    public function login(array $data)
    {
        if (!auth()->attempt([
                'email' => $data['email'],
                'password' => $data['password'],
        ])) {
            throw new AuthenticationException('Invalid credentials.');
        }

        $user = auth()->user();
        $user->tokens()->delete(); // Revoke all previous tokens
        $token = $user->createToken('auth_token')->plainTextToken;

        return [
            'user' => $user,
            'token' => $token,
        ];
    }

    public function logout(User $user): void
    {
        $user->currentAccessToken()->delete();
    }

    public function me(User $user): User
    {
        return $user;
    }
}