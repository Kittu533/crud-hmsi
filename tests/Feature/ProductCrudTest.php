<?php

namespace Tests\Feature;

use App\Models\Product;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProductCrudTest extends TestCase
{
    use RefreshDatabase;

    public function test_product_index_page_can_be_opened(): void
    {
        $response = $this->get(route('dashboard.products.index'));

        $response->assertOk();
        $response->assertSee('Daftar Produk');
    }

    public function test_user_can_create_a_product(): void
    {
        $response = $this->post(route('dashboard.products.store'), [
            'nama' => 'Kopi Susu',
            'deskripsi' => 'Minuman dingin',
            'harga' => 18000,
            'stok' => 12,
        ]);

        $response->assertRedirect(route('dashboard.products.index'));

        $this->assertDatabaseHas('products', [
            'nama' => 'Kopi Susu',
            'stok' => 12,
        ]);
    }

    public function test_user_can_update_a_product(): void
    {
        $product = Product::create([
            'nama' => 'Teh Manis',
            'deskripsi' => 'Awal',
            'harga' => 7000,
            'stok' => 4,
        ]);

        $response = $this->put(route('dashboard.products.update', $product), [
            'nama' => 'Teh Manis Jumbo',
            'deskripsi' => 'Sudah diperbarui',
            'harga' => 9000,
            'stok' => 10,
        ]);

        $response->assertRedirect(route('dashboard.products.index'));

        $this->assertDatabaseHas('products', [
            'id' => $product->id,
            'nama' => 'Teh Manis Jumbo',
            'stok' => 10,
        ]);
    }

    public function test_user_can_delete_a_product(): void
    {
        $product = Product::create([
            'nama' => 'Roti Bakar',
            'deskripsi' => 'Menu sarapan',
            'harga' => 15000,
            'stok' => 8,
        ]);

        $response = $this->delete(route('dashboard.products.destroy', $product));

        $response->assertRedirect(route('dashboard.products.index'));

        $this->assertDatabaseMissing('products', [
            'id' => $product->id,
        ]);
    }
}
