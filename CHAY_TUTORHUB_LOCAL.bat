@echo off
title Khoi Chay TutorHub Pro (Day Online & Quan Ly Gia Su)
chcp 65001 >nul
cls
cd /d "%~dp0"
echo ===================================================================
echo     TUTORHUB PRO - PHÒNG DẠY ONLINE & QUẢN LÝ GIA SƯ
echo ===================================================================
echo.
echo  [1] Đang khởi động máy chủ tài liệu cục bộ...
echo  [2] Hệ thống đang phục vụ 108 chuyên đề Toán 12 và công cụ vẽ PDF.
echo.
echo  Địa chỉ truy cập: http://localhost:8080
echo  Trình duyệt sẽ tự động mở trang web trong giây lát...
echo ===================================================================
echo  (LƯU Ý: Giữ cửa sổ màu đen này trong suốt buổi dạy)
echo ===================================================================

start http://localhost:8080
python -m http.server 8080
if %errorlevel% neq 0 (
    echo.
    echo Khong tim thay Python de mo web server, dang mo file truc tiep bang trinh duyet...
    start index.html
)
pause
