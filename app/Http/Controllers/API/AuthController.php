<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Http\Resources\UserResource;
use App\Http\Requests\Auth\RegisterRequest;
use App\Http\Requests\Auth\LoginRequest;
use App\Models\User;
use App\Services\AuthServices;
use App\traits\ApiResponseTrait;
use Illuminate\Http\JsonResponse;

class AuthController extends Controller
{
    use ApiResponseTrait;
 
    public function __construct(private AuthServices $authServices)
    {
    }

    public function register(RegisterRequest $request): JsonResponse
    {
        $result = $this->authServices->register($request->validated());

        return $this->success(
            'User registered successfully.',
            [
                'user' => $result->original['user'],
                'token' => $result->original['token'],
            ],
            201
        );
    }

    public function login(LoginRequest $request): JsonResponse
    {
        $result = $this->authServices->login($request->validated());

        return $this->success(
            'Login successful.',
            [
                'user' => new UserResource($result['user']),
                'token' => $result['token'],
            ],
        );
    }

    public function logout(Request $request): JsonResponse
    {
        $this->authServices->logout($request->user());

        return $this->success('Logout successful.');
    }

    public function me(Request $request): JsonResponse
    {
        $user = $this->authServices->me($request->user());

        return $this->success(
            'User details retrieved successfully.',
            new UserResource($user)
        );
    }
}
