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
