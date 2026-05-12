<?php

namespace App\Services;
use App\Models\Property;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Auth\Access\AuthorizationException;

class PropertyService
{
    public function getAllFiltered(Request $request, $userId)
    {
        $query = Property::query()->with(['user', 'category'])
            ->where('user_id', $userId);

        if ($request->filled('search')) {
            $search = $request->input('search');
            
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('location', 'like', "%{$search}%");
            });
        }

        if ($request->filled('category')) {
            $query->whereHas('category', function ($q) use ($request) {
                $q->where('name', $request->input('category'));
            });
        }

        return $query->latest()->paginate(15);
    }

    public function findBySlug(String $slug)
    {
        $property = Property::with(['user', 'category'])
            ->where('slug', $slug)
            ->first();

        if (!$property) {
            throw new ModelNotFoundException('Property not found');
        }

        return $property;
    }


    public function ensureNoDuplicateTitle(String $title, int $user_id, ?int $excludeId = null)
    {
        $query = Property::where('title', $title)
            ->where('user_id', $user_id);

        if ($excludeId) {
            $query->where('id', '!=', $excludeId);
        }

        if ($query->exists()) {
            throw ValidationException::withMessages([
                'title' => 'You already have a property with this title. Please choose a different title.'
            ]);
        }
    }

    public function generateUniqueSlug(String $title, ?int $excludeId = null): String
    {
        $slug = Str::slug($title);
        $count = Property::where('slug', 'like', "{$slug}%")->count();

        return $count ? "{$slug}-{$count}" : $slug;
    }
    
    public function create(array $data, Int $userId)
    {
        $this->ensureNoDuplicateTitle($data['title'], $userId);

        $data['user_id'] = $userId;
        $data['slug'] = $this->generateUniqueSlug($data['title']);

        return Property::create($data);
    }

    public function findById(int $id): Property
    {
        $property = Property::find($id);

        if (!$property) {
            throw new ModelNotFoundException('Property not found');
        }

        return $property;
    }

    public function ensureOwnership(Property $property, int $userId): void
    {
        if ($property->user_id !== $userId) {
            throw new AuthorizationException('You do not have permission to modify this property.');
        }
    }

    public function update(int $id, array $data, int $userId)
    {
        $property = $this->findById($id);
        $this->ensureOwnership($property, $userId);
        
        if (isset($data['title']) && $data['title'] !== $property->title) {
            $this->ensureNoDuplicateTitle($data['title'], $userId, $property->id);
            $data['slug'] = $this->generateUniqueSlug($data['title'], $property->id);
        }

        $property->update($data);

        return $property->fresh(['user', 'category']);
    }

    public function delete(int $id, Int $userId): void
    {
        $property = $this->findById($id);
        $this->ensureOwnership($property, $userId);
        $property->delete();
    }
}