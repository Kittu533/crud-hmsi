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

        <div class="actions">
            <a href="{{ route('dashboard.products.edit', $product) }}" class="button">Edit</a>
            <form action="{{ route('dashboard.products.destroy', $product) }}" method="POST">
                @csrf
                @method('DELETE')
                <button type="submit" onclick="return confirm('Hapus produk ini?')">Hapus</button>
            </form>
        </div>
    </section>
@endsection
