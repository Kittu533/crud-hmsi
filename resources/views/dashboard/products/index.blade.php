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
