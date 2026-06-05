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
