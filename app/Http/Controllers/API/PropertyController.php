<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Services\PropertyService;
use App\traits\ApiResponseTrait;
use Illuminate\Http\JsonResponse;
use App\Http\Resources\PropertyResource;
use App\Http\Requests\Property\StorePropertyRequest;
use App\Http\Requests\Property\UpdatePropertyRequest;

class PropertyController extends Controller
{
    use ApiResponseTrait;

    public function __construct(private PropertyService $propertyService)
    {
    }

    public function index(Request $request): JsonResponse
    {
        $properties = $this->propertyService->getAllFiltered($request, auth()->id());
        return $this->success(
            'Properties retrieved successfully.',
            [
                'data' => PropertyResource::collection($properties),
                'meta' => [
                    'current_page' => $properties->currentPage(),
                    'last_page' => $properties->lastPage(),
                    'per_page' => $properties->perPage(),
                    'total' => $properties->total(),
                ],
            ]);
    }

    public function show(string $slug): JsonResponse
    {
        $property = $this->propertyService->findBySlug($slug);
        return $this->success(
            'Property retrieved successfully.', 
            new PropertyResource($property)
        );
    }

    public function store(StorePropertyRequest $request): JsonResponse
    {
       $property = $this->propertyService->create(
            $request->validated(),
            auth()->id()
        );

       return $this->success(
            'Property created successfully.',
            new PropertyResource($property),
            201
        );
    }

    public function update(UpdatePropertyRequest $request, int $id): JsonResponse
    {
        $property = $this->propertyService->update(
            $id,
            $request->validated(),
            auth()->id()
        );

        return $this->success(
            'Property updated successfully.',
            new PropertyResource($property)
        );
    }

    public function destroy(int $id): JsonResponse
    {
        $this->propertyService->delete($id, auth()->id());

        return $this->success('Property deleted successfully.');
    }
}
