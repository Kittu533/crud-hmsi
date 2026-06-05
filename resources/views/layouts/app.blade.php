<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>@yield('title', 'Manajemen Toko')</title>

    @if (file_exists(public_path('build/manifest.json')) || file_exists(public_path('hot')))
        @vite(['resources/css/app.css', 'resources/js/app.js'])
    @else
        <style>
            * {
                box-sizing: border-box;
            }

            body {
                margin: 0;
                font-family: Arial, sans-serif;
                line-height: 1.5;
                color: #222;
                background-color: #f5f5f5;
            }

            a {
                color: #0b57d0;
                text-decoration: none;
            }

            a:hover {
                text-decoration: underline;
            }

            button,
            input,
            textarea {
                font: inherit;
            }

            button {
                cursor: pointer;
            }

            .container {
                width: min(960px, calc(100% - 32px));
                margin: 0 auto;
            }

            .site-header,
            .site-footer {
                background-color: #fff;
                border-bottom: 1px solid #ddd;
            }

            .site-footer {
                border-top: 1px solid #ddd;
                border-bottom: none;
                margin-top: 32px;
                padding: 16px 0;
            }

            .header-inner,
            .page-header-row,
            .actions,
            .nav {
                display: flex;
                gap: 12px;
                align-items: center;
            }

            .header-inner,
            .page-header-row {
                justify-content: space-between;
            }

            .site-header {
                padding: 16px 0;
            }

            .brand {
                display: inline-block;
                font-size: 24px;
                font-weight: bold;
                color: #222;
            }

            .subtitle {
                margin: 4px 0 0;
                color: #666;
                font-size: 14px;
            }

            .nav {
                flex-wrap: wrap;
            }

            main.container {
                padding: 24px 0;
            }

            .page-header {
                margin-bottom: 20px;
            }

            .page-header h1,
            .card h2 {
                margin: 0 0 8px;
            }

            .page-header p,
            .card p {
                margin: 0;
                color: #555;
            }

            .card {
                background-color: #fff;
                border: 1px solid #ddd;
                border-radius: 6px;
                padding: 20px;
            }

            .card + .card,
            .page-header + .card {
                margin-top: 16px;
            }

            .alert {
                padding: 12px 16px;
                border-radius: 6px;
                margin-bottom: 16px;
            }

            .alert-success {
                background-color: #e8f5e9;
                border: 1px solid #b7dfb9;
                color: #1b5e20;
            }

            .button,
            button {
                display: inline-block;
                background-color: #0b57d0;
                color: #fff;
                border: 1px solid #0b57d0;
                padding: 10px 14px;
                border-radius: 6px;
            }

            .button:hover,
            button:hover {
                text-decoration: none;
                opacity: 0.92;
            }

            .button-secondary {
                background-color: #fff;
                color: #222;
                border-color: #bbb;
            }

            .table-wrapper {
                overflow-x: auto;
            }

            table {
                width: 100%;
                border-collapse: collapse;
            }

            th,
            td {
                border: 1px solid #ddd;
                padding: 10px;
                text-align: left;
                vertical-align: top;
            }

            th {
                background-color: #f0f0f0;
            }

            .form-card {
                max-width: 720px;
            }

            .form-group {
                margin-bottom: 16px;
            }

            .form-group label,
            .detail-list dt {
                display: block;
                font-weight: bold;
                margin-bottom: 6px;
            }

            .form-group input,
            .form-group textarea {
                width: 100%;
                padding: 10px 12px;
                border: 1px solid #bbb;
                border-radius: 6px;
                background-color: #fff;
            }

            .form-grid {
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 16px;
            }

            .error-text {
                color: #b00020;
                display: block;
                margin-top: 6px;
            }

            .detail-list {
                display: grid;
                gap: 16px;
                margin: 0 0 20px;
            }

            .detail-list dd {
                margin: 0;
            }

            .actions {
                flex-wrap: wrap;
            }

            .actions form {
                margin: 0;
            }

            ul {
                padding-left: 20px;
            }

            @media (max-width: 640px) {
                .header-inner,
                .page-header-row {
                    align-items: flex-start;
                    flex-direction: column;
                }

                .form-grid {
                    grid-template-columns: 1fr;
                }
            }
        </style>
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
