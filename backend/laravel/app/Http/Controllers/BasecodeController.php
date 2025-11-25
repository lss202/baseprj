<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class BasecodeController extends Controller
{
    /**
     * Hello World 출력
     */
    public function hello()
    {
        return response('Hello World', 200)
            ->header('Content-Type', 'text/plain');
    }

    /**
     * index.blade.php 렌더링 (Blade 템플릿)
     */
    public function index()
    {
        // Blade 템플릿에 변수 전달 예제
        $serverTime = now()->format('Y-m-d H:i:s');
        $frameworkName = 'Laravel';
        
        return view('index', [
            'server_time' => $serverTime,
            'framework_name' => $frameworkName
        ]);
    }

    /**
     * 세션 카운트 증가/조회
     */
    public function session(Request $request)
    {
        $count = $request->session()->get('count', 0);
        $request->session()->put('count', $count + 1);

        return response()->json([
            'count' => $request->session()->get('count'),
            'session_id' => $request->session()->getId()
        ]);
    }

    /**
     * users 테이블 조회
     */
    public function getUsers()
    {
        try {
            $users = DB::table('users')
                ->select('id', 'name', 'created_at')
                ->orderBy('id', 'desc')
                ->get();

            return response()->json([
                'success' => true,
                'users' => $users
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * users 테이블에 데이터 추가
     */
    public function createUser(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:50'
        ]);

        try {
            $id = DB::table('users')->insertGetId([
                'name' => $request->name,
                'created_at' => now()
            ]);

            return response()->json([
                'success' => true,
                'id' => $id,
                'name' => $request->name,
                'message' => 'User created successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'error' => $e->getMessage()
            ], 500);
        }
    }
}

