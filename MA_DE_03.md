# MA_DE_03 – Đề thực hành Khoa học dữ liệu với Python

- **Thời gian:** 60 phút
- **Số câu:** 40 câu
- **Tổng điểm:** 10 điểm (0,25 điểm/câu)
- **Hình thức:** 4 lựa chọn A/B/C/D, chỉ một đáp án đúng.
- **Định hướng:** 75% thực hành, 25% lý thuyết ứng dụng.

## Ma trận độ khó

| Mức độ | Số câu | Câu |
|---|---:|---|
| Nhận biết | 8 | 1–8 |
| Thông hiểu/vận dụng | 20 | 9–28 |
| Vận dụng cao | 12 | 29–40 |

## Đề thi

### Câu 1

Kết quả của phép chia nguyên x // 3 với x = 23 là gì?

A. N chia lấy phần nguyên
B. N chia lấy phần dư
C. N nhân 3
D. Lỗi cú pháp

### Câu 2

Lệnh chuyển chuỗi số 25 thành số nguyên là gì?

A. str("25")
B. float("25")
C. int("25")
D. list("25")

### Câu 3

Với numbers = [2,4,6,8,10], slicing lấy [4,6,8] là gì?

A. numbers[1:4]
B. numbers[1:3]
C. numbers[0:4]
D. numbers[2:5]

### Câu 4

Vòng lặp cộng các số từ 1 đến 4 cho tổng bằng bao nhiêu?

A. 10
B. 9
C. 5
D. 15

### Câu 5

Hàm trả về bình phương của x cần câu lệnh nào?

A. print(x ** 2)
B. return x * 2
C. return x ** 2
D. return x + 2

### Câu 6

23umPy cộng hai mảng cùng kích thước theo cách nào?

A. Theo từng phần tử
B. Nối chuỗi
C. Nhân ma trận bắt buộc
D. Báo lỗi

### Câu 7

Boolean indexing a[a > 25] dùng để làm gì?

A. Lấy phần tử lớn hơn 25
B. Lấy chỉ số 25
C. Đổi kiểu dữ liệu
D. Sắp xếp mảng

### Câu 8

shape của mảng 2 hàng 3 cột là gì?

A. (3,2)
B. (6,)
C. (2,3)
D. (2,2)

### Câu 9

Phép nhân np.array([1,2,3]) * 2 cho kết quả nào?

A. [1,2,3,2]
B. [2,4,6]
C. 6
D. Lỗi

### Câu 10

Lấy hàng 2, cột 1 của ma trận 23umPy dùng chỉ số nào?

A. [0,1]
B. [1,0]
C. [2,1]
D. [1,2]

### Câu 11

Hàm 23umPy tìm giá trị lớn nhất là gì?

A. np.min
B. np.sum
C. np.mean
D. np.max

### Câu 12

Lấy cột Diem của DataFrame dùng gì?

A. df["Diem"]
B. df("Diem")
C. df.Diem()
D. df[1]

### Câu 13

Lọc dòng có Diem > 7 dùng gì?

A. df[df["Diem"] < 7]
B. df["Diem" > 7]
C. df[df["Diem"] > 7]
D. df.filter("Diem" > 7)

### Câu 14

Lấy dòng đầu tiên theo vị trí dùng gì?

A. df.iloc[1]
B. df.iloc[0]
C. df.loc[1]
D. df.head(0)

### Câu 15

Đếm giá trị thiếu dùng gì?

A. sum()
B. isna().sum()
C. count()
D. unique()

### Câu 16

Sắp xếp doanh thu giảm dần dùng gì?

A. sort_values(ascending=False)
B. sort_values(ascending=True)
C. sort_index()
D. sort_values() luôn giảm

### Câu 17

Tạo cột thành tiền từ giá nhân số lượng dùng gì?

A. Gia + SoLuong
B. Gia * SoLuong
C. Gia / SoLuong
D. Gia - SoLuong

### Câu 18

Xóa dòng có giá trị thiếu dùng gì?

A. fillna(0)
B. dropna()
C. isna()
D. notna()

### Câu 19

Đọc CSV bằng hàm nào?

A. pd.read_csv
B. pd.open_csv
C. pd.load
D. pd.read_excel

### Câu 20

Tham số nhận diện ngày khi đọc CSV là gì?

A. index_col
B. dtype
C. parse_dates
D. header

### Câu 21

Label Encoding dùng để làm gì?

A. Xóa nhãn
B. Đổi nhãn chữ thành số
C. Chuẩn hóa 0–1
D. Tạo dữ liệu

### Câu 22

Giá trị lệch xa phần lớn dữ liệu gọi là gì?

A. Trung bình
B. Thiếu
C. Ngoại lệ
D. Nhãn

### Câu 23

IQR thường dùng để làm gì?

A. Phát hiện ngoại lệ
B. Mã hóa chữ
C. Chia tập dữ liệu
D. Vẽ đường

### Câu 24

Thay thiếu bằng trung vị có ưu điểm gì?

A. Ít nhạy với ngoại lệ
B. Luôn lớn nhất
C. Xóa cột
D. Tăng số dòng

### Câu 25

Chuẩn hóa đặc trưng nhằm mục đích gì?

A. Đổi thành chuỗi
B. Đưa về thang đo phù hợp
C. Xóa mọi thiếu
D. Tăng mẫu

### Câu 26

Dữ liệu theo tháng nên biểu diễn bằng gì?

A. Tròn
B. Đường
C. Hộp
D. Phân tán

### Câu 27

So sánh 5 đơn vị thương mại điện tử nên dùng gì?

A. Cột
B. Đường
C. Hộp
D. Nhiệt

### Câu 28

Đặt tên trục tung Matplotlib dùng gì?

A. title
B. xlabel
C. ylabel
D. legend

### Câu 29

Điểm ngoài râu boxplot thường là gì?

A. Trung bình
B. Ngoại lệ tiềm năng
C. Nhỏ nhất
D. Tên biến

### Câu 30

Dự đoán giá nhà là bài toán gì?

A. Phân cụm
B. Phân loại
C. Hồi quy
D. Giảm chiều

### Câu 31

Dự đoán Có/Không là bài toán gì?

A. Hồi quy
B. Phân loại
C. Phân cụm
D. PCA

### Câu 32

Huấn luyện mô hình dùng phương thức nào?

A. predict
B. transform
C. fit
D. score

### Câu 33

Dự đoán dữ liệu mới dùng phương thức nào?

A. fit
B. predict
C. train
D. label

### Câu 34

Tốt trên train, kém trên test là gì?

A. Underfitting
B. Overfitting
C. Chuẩn hóa
D. PCA

### Câu 35

Chia nhóm khi chưa có nhãn là gì?

A. Hồi quy
B. Phân loại
C. Phân cụm
D. Dự báo

### Câu 36

K-means cần chọn gì?

A. Số cụm K
B. Số nhãn
C. Hệ số hồi quy
D. Ngưỡng

### Câu 37

PCA thường dùng để làm gì?

A. Tăng chiều
B. Giảm chiều
C. Điền thiếu
D. Phân loại

### Câu 38

Quy trình dữ liệu hợp lý là gì?

A. Đọc → chia → làm sạch → học → đánh giá
B. Đọc → làm sạch → chia → học → đánh giá
C. Chia → học → đọc → đánh giá
D. Học → đọc → chia → làm sạch

### Câu 39

Dữ liệu có ngoại lệ và thang đo lệch nên làm gì?

A. Xóa hết
B. Tăng dự đoán
C. Kiểm tra ngoại lệ và chuẩn hóa phù hợp
D. Đổi hồi quy thành cụm


### Câu 40

Dữ liệu có ngoại lệ và thang đo lệch nên làm gì trong bối cảnh thương mại điện tử?

A. Xóa hết
B. Tăng số lần dự đoán
C. Kiểm tra ngoại lệ và chuẩn hóa phù hợp
D. Đổi hồi quy thành phân cụm
