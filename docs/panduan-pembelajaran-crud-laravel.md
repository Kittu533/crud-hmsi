# Panduan Pembelajaran CRUD Laravel

## Project Manajemen Toko Sederhana

Dokumen ini dibuat untuk membantu peserta belajar Laravel dari proses setup sampai aplikasi CRUD selesai dijalankan. Project yang dipakai adalah project sederhana dengan fokus utama pada konsep CRUD, bukan pada desain UI.

## Tujuan Pembelajaran

- Memahami alur kerja project Laravel sederhana
- Menjalankan project dari nol di komputer lokal
- Menghubungkan aplikasi ke database
- Memahami peran migration, model, route, controller, dan view
- Membuat fitur CRUD produk
- Menjalankan test dasar untuk memastikan aplikasi berjalan

## Hasil Akhir Yang Diharapkan

Setelah mengikuti panduan ini, peserta diharapkan bisa:

1. Menjalankan project Laravel secara lokal
2. Menambah produk baru
3. Melihat daftar produk
4. Mengubah data produk
5. Menghapus produk
6. Memahami file mana yang perlu diubah saat mengembangkan fitur lanjutan

## 1. Persiapan Software

Sebelum mulai, pastikan software berikut sudah tersedia:

- PHP 8.3 atau lebih baru
- Composer
- Node.js dan npm
- Git
- MySQL Server
- MySQL client atau phpMyAdmin
- Code editor, misalnya VS Code

## 2. Mengenal Project

Project ini adalah aplikasi Laravel sederhana bernama `manajemen-toko`. Fitur utamanya adalah CRUD data produk.

Field produk yang digunakan:

- `nama`
- `deskripsi`
- `harga`
- `stok`

Struktur project dibuat sesederhana mungkin agar peserta fokus belajar logika aplikasi.

## 3. Menjalankan Project Dari Awal

Masuk ke folder project:

```bash
cd /Users/user/project-2026/laravel/manajemen-toko
```

Install dependency PHP:

```bash
composer install
```

Install dependency frontend:

```bash
npm install
```

Buat file environment jika belum ada:

```bash
cp .env.example .env
```

Generate application key:

```bash
php artisan key:generate
```

## 4. Konfigurasi Database

Pada versi modul ini, database utama yang dipakai adalah MySQL karena lebih umum dipakai di project Laravel nyata.

Buat database baru di MySQL, misalnya:

```bash
mysql -u root -p
```

Lalu di dalam MySQL jalankan:

```sql
CREATE DATABASE manajemen_toko;
```

Setelah database dibuat, atur file `.env` seperti berikut:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=manajemen_toko
DB_USERNAME=root
DB_PASSWORD=
```

Penjelasan:

- `DB_CONNECTION=mysql` artinya Laravel memakai MySQL
- `DB_HOST=127.0.0.1` artinya database berjalan di komputer lokal
- `DB_PORT=3306` adalah port default MySQL
- `DB_DATABASE=manajemen_toko` adalah nama database yang tadi dibuat
- `DB_USERNAME` dan `DB_PASSWORD` disesuaikan dengan akun MySQL masing-masing

Jika password MySQL tidak kosong, isi bagian `DB_PASSWORD` sesuai konfigurasi lokal.

## 5. Menjalankan Migration

Sebelum migration dijalankan, Laravel harus tahu struktur tabel apa yang ingin dibuat. Struktur itu disimpan di file migration.

Kalau peserta ingin membuat migration dari nol, command dasarnya adalah:

```bash
php artisan make:migration create_products_table
```

Karena project ini sudah memiliki file migration, maka peserta tinggal mempelajari dan menjalankannya.

Setelah database siap, jalankan migration:

```bash
php artisan migrate
```

Migration produk berada di file:

```php
database/migrations/2026_05_22_065655_create_products_table.php
```

Isi penting migration tersebut:

```php
Schema::create('products', function (Blueprint $table) {
    $table->id();
    $table->string('nama');
    $table->text('deskripsi')->nullable();
    $table->integer('stok')->default(0);
    $table->decimal('harga', 10, 2);
    $table->timestamps();
});
```

Penjelasan:

- `id()` membuat primary key otomatis
- `nama` untuk nama produk
- `deskripsi` boleh kosong
- `stok` default `0`
- `harga` memakai format angka desimal
- `timestamps()` membuat `created_at` dan `updated_at`

Jika peserta ingin mengulang migration dari awal saat latihan, bisa gunakan:

```bash
php artisan migrate:fresh
```

Perintah ini akan menghapus semua tabel lalu membuat ulang dari migration yang ada.

## 6. Menjalankan Aplikasi

Jalankan server Laravel:

```bash
php artisan serve
```

Jika ingin asset CSS termuat saat pengembangan:

```bash
npm run dev
```

Setelah itu buka browser:

```text
http://127.0.0.1:8000
```

## 7. Struktur Folder Yang Perlu Dipahami

Folder yang paling sering dipakai saat belajar CRUD:

- `app/Models` untuk model
- `app/Http/Controllers` untuk controller
- `resources/views` untuk tampilan Blade
- `routes` untuk route aplikasi
- `database/migrations` untuk struktur tabel
- `tests/Feature` untuk pengujian fitur

### Contoh peta folder sederhana

```text
manajemen-toko/
├── app/
│   ├── Http/Controllers/
│   │   └── ProductController.php
│   └── Models/
│       ├── Product.php
│       └── User.php
├── database/
│   └── migrations/
├── resources/
│   ├── css/
│   ├── js/
│   └── views/
├── routes/
│   └── web.php
└── tests/
    └── Feature/
```

Peta ini penting supaya peserta tidak bingung saat berpindah dari satu file ke file lain.

### Cara membaca alur file di Laravel

Untuk fitur CRUD sederhana, peserta bisa mengikuti alur berikut:

1. User membuka URL di browser
2. URL tersebut dicocokkan oleh file `routes/web.php`
3. Route memanggil method di `ProductController`
4. Controller berinteraksi dengan model `Product`
5. Controller mengirim data ke view Blade
6. View Blade menampilkan hasil ke browser

Kalau peserta paham alur ini, mereka akan lebih mudah mengerti kenapa satu fitur biasanya menyentuh beberapa file sekaligus.

### Checklist sebelum mulai coding

Sebelum peserta mulai mengubah kode, biasakan cek hal-hal berikut:

- server Laravel sudah berjalan
- database sudah dibuat
- koneksi MySQL di `.env` sudah benar
- migration sudah sukses
- route yang dipakai benar
- nama field form sama dengan nama field di database
- model punya `fillable` yang sesuai
- view mengarah ke route yang benar

## 8. Command Dasar Membuat File Laravel

Sebelum masuk ke model dan controller yang sudah ada, peserta perlu tahu command dasar untuk membuat file Laravel.

### a. Membuat model

Untuk membuat model `Product`, command dasarnya:

```bash
php artisan make:model Product
```

Kalau ingin sekaligus membuat migration:

```bash
php artisan make:model Product -m
```

Kalau ingin sekaligus membuat controller dan migration:

```bash
php artisan make:model Product -mcr
```

Penjelasan singkat:

- `-m` membuat migration
- `-c` membuat controller
- `-r` membuat resource controller

### b. Membuat controller

Kalau hanya ingin membuat controller biasa:

```bash
php artisan make:controller ProductController
```

Kalau ingin membuat controller resource untuk CRUD:

```bash
php artisan make:controller ProductController --resource
```

Controller resource otomatis menyiapkan method seperti:

- `index`
- `create`
- `store`
- `show`
- `edit`
- `update`
- `destroy`

### c. Membuat migration

Kalau hanya ingin membuat migration tabel produk:

```bash
php artisan make:migration create_products_table
```

Kalau ingin migration yang langsung terhubung ke tabel tertentu:

```bash
php artisan make:migration create_products_table --create=products
```

Command ini memudahkan peserta membuat struktur database secara lebih terarah.

## 9. Model Product

Model produk ada di file:

```php
app/Models/Product.php
```

Isi model:

```php
class Product extends Model
{
    protected $fillable = [
        'nama',
        'deskripsi',
        'harga',
        'stok',
    ];
}
```

Penjelasan:

- `fillable` menentukan field yang boleh diisi lewat `create()` atau `update()`
- Ini penting agar Laravel mengizinkan penyimpanan data massal secara aman

## 10. Routing CRUD

Route utama ada di:

```php
routes/web.php
```

Isi route:

```php
Route::get('/', function () {
    return view('welcome');
});

Route::prefix('dashboard')->name('dashboard.')->group(function () {
    Route::resource('products', ProductController::class);
});
```

Penjelasan:

- Halaman `/` menampilkan welcome page sederhana
- Semua route produk berada di bawah prefix `/dashboard`
- `Route::resource()` otomatis membuat route CRUD lengkap

Route yang dihasilkan:

1. `GET /dashboard/products`
2. `GET /dashboard/products/create`
3. `POST /dashboard/products`
4. `GET /dashboard/products/{product}`
5. `GET /dashboard/products/{product}/edit`
6. `PUT/PATCH /dashboard/products/{product}`
7. `DELETE /dashboard/products/{product}`

Untuk melihat daftar route:

```bash
php artisan route:list --name=dashboard.products
```

## 11. Controller CRUD

Controller utama ada di:

```php
app/Http/Controllers/ProductController.php
```

Contoh method penting:

```php
public function index(): View
{
    $products = Product::latest()->get();

    return view('dashboard.products.index', compact('products'));
}
```

Fungsi `index()`:

- Mengambil semua data produk
- Mengurutkan dari data terbaru
- Mengirim data ke view daftar produk

Method `store()`:

```php
public function store(Request $request): RedirectResponse
{
    $validated = $request->validate([
        'nama' => ['required', 'string', 'max:255'],
        'deskripsi' => ['nullable', 'string'],
        'harga' => ['required', 'numeric', 'min:0'],
        'stok' => ['required', 'integer', 'min:0'],
    ]);

    Product::create($validated);

    return redirect()
        ->route('dashboard.products.index')
        ->with('success', 'Produk berhasil ditambahkan.');
}
```

Pelajaran penting dari `store()`:

- Validasi dilakukan sebelum simpan data
- Data yang valid disimpan dengan `Product::create()`
- Setelah selesai, user diarahkan kembali ke daftar produk

Method `update()`:

```php
public function update(Request $request, Product $product): RedirectResponse
{
    $validated = $request->validate([
        'nama' => ['required', 'string', 'max:255'],
        'deskripsi' => ['nullable', 'string'],
        'harga' => ['required', 'numeric', 'min:0'],
        'stok' => ['required', 'integer', 'min:0'],
    ]);

    $product->update($validated);

    return redirect()
        ->route('dashboard.products.index')
        ->with('success', 'Produk berhasil diperbarui.');
}
```

Method `destroy()`:

```php
public function destroy(Product $product): RedirectResponse
{
    $product->delete();

    return redirect()
        ->route('dashboard.products.index')
        ->with('success', 'Produk berhasil dihapus.');
}
```

## 12. View Blade

View utama berada di:

- `resources/views/layouts/app.blade.php`
- `resources/views/dashboard/products/index.blade.php`
- `resources/views/dashboard/products/create.blade.php`
- `resources/views/dashboard/products/edit.blade.php`
- `resources/views/dashboard/products/show.blade.php`
- `resources/views/dashboard/products/partials/form.blade.php`

### a. Layout utama

Layout dipakai sebagai kerangka halaman:

```php
@include('components.header')
@yield('content')
@include('components.footer')
```

Artinya:

- Header dipakai ulang
- Isi halaman dimasukkan lewat `@yield('content')`
- Footer dipakai ulang

Contoh layout utama yang dipakai di project ini:

```php
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>@yield('title', 'Manajemen Toko')</title>

    @if (file_exists(public_path('build/manifest.json')) || file_exists(public_path('hot')))
        @vite(['resources/css/app.css', 'resources/js/app.js'])
    @endif
</head>
<body>
    @include('components.header')

    <main class="container">
        @if (session('success'))
            <div class="alert alert-success">
                {{ session('success') }}
            </div>
        @endif

        @yield('content')
    </main>

    @include('components.footer')
</body>
</html>
```

Yang perlu dipahami peserta:

- `@yield('title')` dipakai untuk judul halaman yang berbeda-beda
- `@include()` dipakai untuk memanggil komponen yang dipakai berulang
- `session('success')` dipakai untuk flash message setelah create, update, dan delete

Komponen pendukung yang ikut dipanggil:

```php
resources/views/components/header.blade.php
resources/views/components/footer.blade.php
```

Dengan pola ini, peserta belajar bahwa tampilan tidak harus ditulis berulang di setiap halaman.

### b. Halaman daftar produk

View daftar produk menampilkan semua data dalam tabel:

```php
@foreach ($products as $product)
    <tr>
        <td>{{ $loop->iteration }}</td>
        <td>{{ $product->nama }}</td>
        <td>{{ $product->deskripsi ?: '-' }}</td>
        <td>Rp {{ number_format($product->harga, 0, ',', '.') }}</td>
        <td>{{ $product->stok }}</td>
    </tr>
@endforeach
```

Konsep yang dipelajari:

- Looping data dari controller
- Menampilkan angka harga dengan format rupiah
- Menangani deskripsi kosong

Versi halaman daftar produk yang lebih lengkap:

```php
@extends('layouts.app')

@section('title', 'Daftar Produk')

@section('content')
    <section class="page-header page-header-row">
        <div>
            <h1>Daftar Produk</h1>
            <p>Halaman ini dipakai untuk membaca data produk yang tersimpan.</p>
        </div>

        <a href="{{ route('dashboard.products.create') }}" class="button">Tambah Produk</a>
    </section>

    <section class="card">
        @if ($products->isEmpty())
            <p>Belum ada data produk.</p>
        @else
            <div class="table-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th>No</th>
                            <th>Nama</th>
                            <th>Deskripsi</th>
                            <th>Harga</th>
                            <th>Stok</th>
                            <th>Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        @foreach ($products as $product)
                            <tr>
                                <td>{{ $loop->iteration }}</td>
                                <td>{{ $product->nama }}</td>
                                <td>{{ $product->deskripsi ?: '-' }}</td>
                                <td>Rp {{ number_format($product->harga, 0, ',', '.') }}</td>
                                <td>{{ $product->stok }}</td>
                                <td class="actions">
                                    <a href="{{ route('dashboard.products.show', $product) }}">Detail</a>
                                    <a href="{{ route('dashboard.products.edit', $product) }}">Edit</a>
                                    <form action="{{ route('dashboard.products.destroy', $product) }}" method="POST">
                                        @csrf
                                        @method('DELETE')
                                        <button type="submit" onclick="return confirm('Hapus produk ini?')">Hapus</button>
                                    </form>
                                </td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            </div>
        @endif
    </section>
@endsection
```

Tambahan konsep yang bisa dipelajari:

- `@extends('layouts.app')` berarti view ini memakai layout utama
- `@section('content')` berarti isi halaman dikirim ke layout
- `@if ($products->isEmpty())` dipakai untuk kondisi saat data belum ada
- Tombol hapus menggunakan form dengan method `DELETE`

### c. Form tambah dan edit

Form dibuat reusable melalui partial:

```php
resources/views/dashboard/products/partials/form.blade.php
```

Contoh input:

```php
<input
    id="nama"
    name="nama"
    type="text"
    value="{{ old('nama', $product?->nama) }}"
    required
>
```

Penjelasan:

- `old()` menjaga input tetap tampil jika validasi gagal
- `$product?->nama` dipakai saat edit data
- Satu partial bisa dipakai untuk create dan edit

Contoh view `create.blade.php`:

```php
@extends('layouts.app')

@section('title', 'Tambah Produk')

@section('content')
    <section class="page-header">
        <h1>Tambah Produk</h1>
        <p>Gunakan form ini untuk menambahkan data produk baru.</p>
    </section>

    <section class="card form-card">
        <form action="{{ route('dashboard.products.store') }}" method="POST">
            @csrf
            @include('dashboard.products.partials.form', [
                'product' => null,
                'submitLabel' => 'Simpan',
            ])
        </form>
    </section>
@endsection
```

Contoh view `edit.blade.php`:

```php
@extends('layouts.app')

@section('title', 'Edit Produk')

@section('content')
    <section class="page-header">
        <h1>Edit Produk</h1>
        <p>Perbarui data produk yang sudah tersimpan.</p>
    </section>

    <section class="card form-card">
        <form action="{{ route('dashboard.products.update', $product) }}" method="POST">
            @csrf
            @method('PUT')
            @include('dashboard.products.partials.form', [
                'product' => $product,
                'submitLabel' => 'Update',
            ])
        </form>
    </section>
@endsection
```

Hal penting yang perlu dijelaskan ke peserta:

- Form create memakai route `store`
- Form edit memakai route `update`
- Form edit butuh `@method('PUT')` karena HTML form default-nya hanya `GET` dan `POST`
- Partial form dipakai ulang agar kode tidak dobel

### d. Partial form

Contoh partial form yang dipakai bersama oleh halaman tambah dan edit:

```php
<div class="form-group">
    <label for="nama">Nama Produk</label>
    <input
        id="nama"
        name="nama"
        type="text"
        value="{{ old('nama', $product?->nama) }}"
        required
    >
    @error('nama')
        <small class="error-text">{{ $message }}</small>
    @enderror
</div>

<div class="form-group">
    <label for="deskripsi">Deskripsi</label>
    <textarea
        id="deskripsi"
        name="deskripsi"
        rows="4"
    >{{ old('deskripsi', $product?->deskripsi) }}</textarea>
    @error('deskripsi')
        <small class="error-text">{{ $message }}</small>
    @enderror
</div>

<div class="form-grid">
    <div class="form-group">
        <label for="harga">Harga</label>
        <input
            id="harga"
            name="harga"
            type="number"
            min="0"
            step="0.01"
            value="{{ old('harga', $product?->harga) }}"
            required
        >
        @error('harga')
            <small class="error-text">{{ $message }}</small>
        @enderror
    </div>

    <div class="form-group">
        <label for="stok">Stok</label>
        <input
            id="stok"
            name="stok"
            type="number"
            min="0"
            value="{{ old('stok', $product?->stok) }}"
            required
        >
        @error('stok')
            <small class="error-text">{{ $message }}</small>
        @enderror
    </div>
</div>
```

Pelajaran yang bisa ditekankan:

- `name` pada input harus sama dengan key validasi di controller
- `@error()` dipakai untuk menampilkan pesan error validasi
- `old()` membantu mempertahankan input lama saat gagal validasi

### e. Halaman detail produk

Contoh view `show.blade.php`:

```php
@extends('layouts.app')

@section('title', 'Detail Produk')

@section('content')
    <section class="page-header page-header-row">
        <div>
            <h1>Detail Produk</h1>
            <p>Halaman ini menampilkan satu data produk secara lengkap.</p>
        </div>

        <a href="{{ route('dashboard.products.index') }}" class="button button-secondary">Kembali</a>
    </section>

    <section class="card">
        <dl class="detail-list">
            <div>
                <dt>Nama Produk</dt>
                <dd>{{ $product->nama }}</dd>
            </div>
            <div>
                <dt>Deskripsi</dt>
                <dd>{{ $product->deskripsi ?: '-' }}</dd>
            </div>
            <div>
                <dt>Harga</dt>
                <dd>Rp {{ number_format($product->harga, 0, ',', '.') }}</dd>
            </div>
            <div>
                <dt>Stok</dt>
                <dd>{{ $product->stok }}</dd>
            </div>
        </dl>
    </section>
@endsection
```

Manfaat halaman detail:

- Peserta belajar menampilkan satu data secara spesifik
- Peserta memahami perbedaan antara halaman `index` dan `show`
- Bisa menjadi dasar untuk fitur lanjutan seperti detail stok atau histori produk

### f. Peran file CSS sederhana

Karena project ini fokus belajar CRUD, styling dibuat ringan. File CSS utama berada di:

```php
resources/css/app.css
```

Tujuan file ini bukan membuat tampilan mewah, tetapi:

- memberi struktur dasar agar form dan tabel nyaman dibaca
- memperlihatkan bahwa layout masih bisa rapi tanpa framework CSS yang rumit
- memberi ruang bagi peserta untuk mengembangkan style mereka sendiri

Ini juga bisa menjadi contoh bahwa tampilan sederhana sering kali lebih baik untuk materi pembelajaran dasar.

## 13. Alur CRUD Yang Terjadi

Sebelum masuk ke detail create, read, update, delete, peserta perlu melihat gambar besar alurnya:

1. Route menerima request
2. Controller memproses request
3. Model membaca atau menulis data ke database
4. View menampilkan hasil
5. Redirect dan flash message memberi umpan balik ke user

Kalau dijelaskan dengan pola ini, peserta biasanya lebih mudah memahami hubungan antar file.

### Create

1. User membuka halaman tambah produk
2. User mengisi form
3. Form dikirim ke route `dashboard.products.store`
4. Controller melakukan validasi
5. Data disimpan ke tabel `products`
6. User kembali ke halaman daftar

### Read

1. User membuka halaman daftar produk
2. Controller mengambil data dari database
3. View menampilkan data dalam tabel

### Update

1. User membuka halaman edit
2. Form otomatis berisi data lama
3. User mengubah data
4. Controller melakukan validasi
5. Data diperbarui di database

### Delete

1. User menekan tombol hapus
2. Form `DELETE` dikirim ke controller
3. Data dihapus dari database
4. User diarahkan kembali ke daftar produk

## 13. Flash Message

Setelah create, update, atau delete, sistem menampilkan pesan sukses:

```php
->with('success', 'Produk berhasil ditambahkan.');
```

Lalu layout menampilkannya:

```php
@if (session('success'))
    <div class="alert alert-success">
        {{ session('success') }}
    </div>
@endif
```

Ini berguna agar peserta paham bagaimana memberi feedback ke user setelah aksi berhasil.

## 14. Validasi Form

Validasi adalah bagian penting dari CRUD. Aturan validasi saat ini:

- `nama` wajib diisi
- `deskripsi` boleh kosong
- `harga` harus angka dan tidak boleh negatif
- `stok` harus bilangan bulat dan tidak boleh negatif

Tujuan validasi:

- Menjaga data tetap rapi
- Mencegah input kosong atau salah format
- Menjadi contoh best practice dasar di Laravel

## 15. Testing Fitur CRUD

Project ini sudah memiliki test fitur CRUD di:

```php
tests/Feature/ProductCrudTest.php
```

Untuk menjalankan semua test:

```bash
php artisan test
```

Test yang diperiksa:

- halaman daftar produk bisa dibuka
- produk bisa dibuat
- produk bisa diupdate
- produk bisa dihapus

Contoh manfaat penjelasan testing untuk peserta:

- peserta tahu bahwa coding tidak cukup hanya “berjalan di browser”
- peserta mulai mengenal cara memeriksa fitur secara otomatis
- peserta memahami bahwa perubahan kecil pun bisa diuji ulang dengan cepat

Ini penting untuk memperkenalkan peserta pada kebiasaan pengembangan yang lebih rapi.

## 16. Strategi Menjelaskan Materi Ke Peserta

Jika modul ini dipakai untuk mengajar di kelas, urutan penjelasan yang nyaman adalah:

1. Tunjukkan hasil akhir aplikasi lebih dulu
2. Jelaskan struktur folder inti
3. Bahas database dan migration
4. Bahas model
5. Bahas route
6. Bahas controller
7. Bahas view
8. Lakukan demo tambah, edit, dan hapus data
9. Tutup dengan menjalankan test

Pendekatan ini membantu peserta melihat hubungan antara teori dan praktik.

## 17. Urutan Belajar Yang Disarankan Untuk Peserta

Urutan belajar yang nyaman:

1. Jalankan project sampai berhasil terbuka di browser
2. Pahami migration dan tabel `products`
3. Baca model `Product`
4. Baca route `web.php`
5. Ikuti alur `index`, `create`, `store`
6. Lanjutkan ke `edit`, `update`, `destroy`
7. Pelajari view Blade
8. Jalankan test
9. Modifikasi fitur kecil sebagai latihan

## 18. Latihan Mandiri Peserta

Setelah CRUD dasar dipahami, peserta bisa mencoba:

1. Menambah field `kategori`
2. Menambah field `gambar`
3. Membuat pencarian produk berdasarkan nama
4. Menambahkan pagination
5. Menambahkan validasi yang lebih detail
6. Mengubah tampilan dengan CSS buatan sendiri
7. Membuat halaman dashboard ringkas

## 19. Kesalahan Umum Peserta Pemula

Beberapa kesalahan yang sering muncul saat pertama belajar CRUD:

1. Lupa menambahkan `name` pada input form
2. Salah menulis nama route
3. Lupa menambahkan `@csrf`
4. Lupa menambahkan `@method('PUT')` saat update
5. Field belum dimasukkan ke `fillable`
6. Migration belum dijalankan ulang setelah perubahan struktur tabel
7. Mengubah view tetapi lupa reload halaman atau clear cache

Bagian ini penting agar peserta tahu bahwa error kecil seperti ini sangat normal saat belajar.

## 20. Troubleshooting Yang Sering Terjadi

### Error koneksi database

Cek kembali:

- file `.env`
- nama database MySQL
- username dan password MySQL
- service MySQL berjalan
- hasil command `php artisan migrate`

Untuk memastikan MySQL aktif, peserta bisa mencoba:

```bash
mysql -u root -p
```

Jika berhasil masuk, berarti server MySQL berjalan.

### CSS tidak muncul

Jalankan:

```bash
npm run dev
```

Atau build asset:

```bash
npm run build
```

### Perubahan route tidak terbaca

Jalankan:

```bash
php artisan optimize:clear
```

### Validasi terasa tidak jalan

Pastikan:

- input memiliki atribut `name`
- method form sesuai
- route yang dipanggil benar

### Migration gagal dijalankan

Biasanya penyebabnya:

- database belum dibuat
- koneksi MySQL salah
- username atau password salah
- port MySQL bukan `3306`

Kalau baru pertama setup, pastikan urutannya seperti ini:

1. buat database di MySQL
2. isi `.env`
3. jalankan `php artisan migrate`
4. jalankan `php artisan serve`

## 21. Ringkasan Per File

Berikut ringkasan fungsi file penting dalam project ini:

- `routes/web.php`: mendefinisikan URL aplikasi
- `app/Models/Product.php`: merepresentasikan data produk
- `app/Http/Controllers/ProductController.php`: menangani logika CRUD
- `resources/views/layouts/app.blade.php`: kerangka tampilan utama
- `resources/views/dashboard/products/index.blade.php`: daftar produk
- `resources/views/dashboard/products/create.blade.php`: form tambah produk
- `resources/views/dashboard/products/edit.blade.php`: form edit produk
- `resources/views/dashboard/products/show.blade.php`: detail satu produk
- `resources/views/dashboard/products/partials/form.blade.php`: form reusable
- `tests/Feature/ProductCrudTest.php`: pengujian fitur CRUD

Ringkasan seperti ini membantu peserta mengingat file mana yang perlu dibuka saat ingin memperbaiki bagian tertentu.

## 22. Ringkasan Materi

Dalam project ini peserta belajar bahwa CRUD di Laravel dibangun dari beberapa bagian yang saling terhubung:

- database menyimpan data
- migration membuat struktur tabel
- model mewakili data
- route menghubungkan URL ke controller
- controller berisi logika aplikasi
- view menampilkan data ke pengguna
- test membantu memastikan fitur tetap aman

Jika peserta memahami hubungan semua bagian ini, maka mereka sudah punya fondasi yang sangat baik untuk lanjut ke Laravel yang lebih kompleks.

## 23. Penutup

Project ini memang sengaja dibuat sederhana. Fokus utamanya adalah membantu peserta memahami alur CRUD secara utuh tanpa terdistraksi oleh desain yang rumit.

Setelah peserta nyaman dengan dasar ini, pengembangan berikutnya bisa diarahkan ke:

- styling dan UI
- upload gambar
- autentikasi
- relasi antar tabel
- filter dan pencarian
- pagination
- deployment

Selamat belajar dan selamat bereksperimen.
