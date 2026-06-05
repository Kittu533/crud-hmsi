@extends('layouts.app')

@section('title', 'Beranda')

@section('content')
    <section class="page-header">
        <h1>Selamat datang</h1>
        <p>Aplikasi ini dibuat sederhana supaya fokus utamanya ada di proses CRUD produk.</p>
    </section>

    <section class="card">
        <h2>Yang bisa dipelajari</h2>
        <ul>
            <li>Menampilkan daftar data produk</li>
            <li>Menambah data produk baru</li>
            <li>Mengubah data yang sudah ada</li>
            <li>Menghapus data produk</li>
        </ul>

        <p>
            <a href="{{ route('dashboard.products.index') }}" class="button">Mulai ke halaman produk</a>
        </p>
    </section>
@endsection
