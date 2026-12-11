# MA_DE_06 – Đề thực hành Khoa học dữ liệu với Python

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

Cho x = 37, y = 6. Kết quả của `x // y` là gì?

A. 1
B. 6
C. 7
D. 6.166666666666667

### Câu 2

Mã vùng của khách hàng được lưu bằng chuỗi "061". Kiểu dữ liệu nào giữ được số 0 ở đầu?

A. str
B. int
C. float
D. bool

### Câu 3

Với `a = [4, 9, 14, 19]`, biểu thức `a[1:3]` trả về gì?

A. [4, 9]
B. [9, 14, 19]
C. [14, 19]
D. [9, 14]

### Câu 4

Trong Python, cấu trúc nào ánh xạ tên chỉ tiêu sang giá trị trong bộ dữ liệu dư nợ?

A. tuple
B. set
C. dict
D. range

### Câu 5

Hàm nào chuyển số lượng giao dịch 6 từ chuỗi sang số nguyên?

A. str()
B. int()
C. list()
D. bool()

### Câu 6

Với `import numpy as np`, phép cộng hai mảng cùng kích thước mặc định thực hiện thế nào?

A. Cộng từng phần tử
B. Nối hai mảng thành chuỗi
C. Luôn nhân ma trận
D. Cộng tổng toàn mảng thành một số

### Câu 7

Mảng có 2 hàng và 6 cột có `shape` nào?

A. (6, 2)
B. (12,)
C. (2, 7)
D. (2, 6)

### Câu 8

Trong pandas, chọn dòng thứ hai theo vị trí dùng biểu thức nào?

A. df.iloc[2]
B. df.loc[1]
C. df.iloc[1]
D. df.row(1)

### Câu 9

Cho `a = np.array([4, 9, 14])`. Giá trị của `a + 2` là gì?

A. [4, 9, 14, 2]
B. [6, 11, 16]
C. [6]
D. 2

### Câu 10

Với `a = np.array([4, 9, 14, 19])`, kết quả của `a[a > 10]` là gì?

A. [14, 19]
B. [4, 9]
C. [10]
D. 4

### Câu 11

Muốn đếm số dòng theo từng nhóm `ChiNhanh` trong dữ liệu dư nợ, chọn biểu thức nào?

A. df.sort_values().size()
B. df.dropna().count()
C. df.iloc.groupby().sum()
D. df.groupby('ChiNhanh').size()

### Câu 12

Muốn đếm số lần xuất hiện của từng loại giao dịch trong cột `Loai`, dùng gì?

A. df['Loai'].mean()
B. df['Loai'].sort_index()
C. df['Loai'].value_counts()
D. df['Loai'].isna()

### Câu 13

Cột `DuNo` có giá trị thiếu; muốn thay bằng trung vị của chính cột, dùng lệnh nào?

A. df.drop_duplicates()
B. df['DuNo'].fillna(df['DuNo'].median())
C. df['DuNo'].sort_values()
D. df.fillna(method='backfill')

### Câu 14

Sắp xếp DataFrame theo `DuNo` từ lớn xuống nhỏ, tham số nào cần đặt?

A. ascending=False
B. ascending=True
C. inplace=False
D. axis=1

### Câu 15

Tính tổng `DuNo` theo từng nhóm `ChiNhanh`, chuỗi thao tác nào đúng?

A. df.sum(by='ChiNhanh')
B. df['ChiNhanh'].groupby().mean()
C. df.sort_values('ChiNhanh').sum()
D. df.groupby('ChiNhanh')['DuNo'].sum()

### Câu 16

Hai bảng có chung khóa `MaDon`; muốn ghép các dòng có khóa khớp, dùng gì?

A. pd.concat(a, b, on='MaDon')
B. a.append(b, key='MaDon')
C. pd.merge(a, b, on='MaDon')
D. pd.join(a, b, how='filter')

### Câu 17

Đổi tên cột `DT` thành `DuNo` trong pandas, dùng gì?

A. df.columns('DT', 'DuNo')
B. df.rename(columns={'DT': 'DuNo'})
C. df.replace('DT', 'DuNo')
D. df.set_index('DuNo')

### Câu 18

Khi đọc CSV có cột ngày `Ngay`, tham số nào giúp phân tích cột đó thành ngày?

A. parse_dates=['Ngay']
B. date=True
C. index_col='Ngay'
D. dtype='datetime'

### Câu 19

Bảng ghi giao dịch bị lặp nguyên dòng; lệnh nào loại các dòng trùng?

A. df.dropna()
B. df.unique()
C. df.sort_values()
D. df.drop_duplicates()

### Câu 20

Ghép hai DataFrame có cùng cấu trúc và cần nối thêm các dòng, chọn thao tác nào?

A. pd.merge(a, b, on='index')
B. a.groupby(b)
C. pd.concat([a, b], ignore_index=True)
D. pd.join(a, b, how='append')

### Câu 21

Biểu diễn `dư nợ` theo tháng để thấy xu hướng thời gian, nên chọn biểu đồ nào?

A. Biểu đồ tròn
B. Biểu đồ đường
C. Biểu đồ hộp
D. Biểu đồ phân tán

### Câu 22

So sánh tổng `dư nợ` giữa 4 nhóm trong cùng một quý, biểu đồ nào phù hợp?

A. Biểu đồ cột
B. Biểu đồ đường nhiều trục
C. Biểu đồ phân tán
D. Biểu đồ hộp

### Câu 23

Muốn xem mối liên hệ giữa thu nhập và `dư nợ` của các hộ, dùng biểu đồ nào?

A. Biểu đồ tròn
B. Biểu đồ đường theo danh mục
C. Biểu đồ cột đơn
D. Biểu đồ phân tán

### Câu 24

Trong Matplotlib, đặt nhãn trục tung cho đại lượng `dư nợ` bằng phương thức nào?

A. plt.xlabel()
B. plt.legend()
C. plt.ylabel()
D. plt.xticks()

### Câu 25

Mô hình dự báo `dư nợ` có điểm train cao nhưng test thấp. Hiện tượng nào có khả năng xảy ra?

A. Thiếu dữ liệu kiểm tra
B. Quá khớp (overfitting)
C. Chuẩn hóa thành công
D. Mô hình chưa được fit

### Câu 26

Mục tiêu là dự đoán giá trị số liên tục của `dư nợ`; đây là dạng bài nào?

A. Hồi quy
B. Phân loại
C. Phân cụm
D. Giảm chiều

### Câu 27

Mục tiêu dự đoán khách hàng có/không rời dịch vụ; đây là dạng bài nào?

A. Hồi quy nhiều biến
B. Phân cụm
C. Giảm chiều
D. Phân loại nhị phân

### Câu 28

Trong scikit-learn, phương thức nào học tham số từ tập huấn luyện?

A. model.predict(X_train)
B. model.transform(y_test)
C. model.fit(X_train, y_train)
D. model.score(y_train, X_train)

### Câu 29

Sau khi huấn luyện, phương thức nào tạo dự đoán cho bộ đặc trưng mới?

A. model.fit(X_new)
B. model.predict(X_new)
C. model.train(X_new)
D. model.label(X_new)

### Câu 30

Vì sao chỉ fit bộ chuẩn hóa trên tập train rồi mới biến đổi tập test?

A. Để tránh rò rỉ thông tin từ tập kiểm tra
B. Để làm tăng số dòng dữ liệu
C. Để bỏ qua tập huấn luyện
D. Để biến nhãn thành đặc trưng

### Câu 31

Bộ phân loại bỏ sót nhiều khách hàng thực sự rời dịch vụ. Chỉ số nào đánh giá khả năng bắt đúng nhóm này?

A. R² của biến liên tục
B. MAE trên train
C. Số cụm K
D. Recall của lớp rời dịch vụ

### Câu 32

Với nhãn mất cân bằng mạnh, vì sao accuracy có thể gây hiểu nhầm?

A. Accuracy luôn bằng recall
B. Accuracy chỉ dùng cho hồi quy
C. Dự đoán toàn lớp đa số vẫn có thể cho accuracy cao
D. Accuracy bỏ qua mọi dự đoán đúng

### Câu 33

Dùng kiểm định chéo trên tập huấn luyện chủ yếu để làm gì?

A. Thay thế hoàn toàn tập kiểm tra cuối
B. Ước lượng độ ổn định và chọn cấu hình mô hình
C. Tạo thêm nhãn thực
D. Xóa các đặc trưng tương quan

### Câu 34

Dữ liệu `dư nợ` có một giá trị cực lớn; thống kê nào thường ít nhạy với ngoại lệ hơn trung bình?

A. Trung vị
B. Trung bình
C. Tổng
D. Phương sai

### Câu 35

Cây quyết định quá sâu đang overfit. Điều chỉnh nào thường giúp giảm độ phức tạp?

A. Tăng số chiều mục tiêu
B. Bỏ tập kiểm tra
C. Đặt max_depth lớn hơn
D. Giảm max_depth

### Câu 36

Dự báo `dư nợ` tháng kế tiếp; cách chia nào tránh dùng tương lai để dự đoán quá khứ?

A. Xáo trộn ngẫu nhiên mọi tháng
B. Train bằng dữ liệu tháng sau
C. Chia theo thời gian, train ở giai đoạn trước và test ở giai đoạn sau
D. Đưa nhãn test vào đặc trưng

### Câu 37

Lọc dòng có `DuNo > 0` trong pandas, biểu thức nào dùng Boolean mask đúng?

A. df['DuNo' > 0]
B. df[df['DuNo'] > 0]
C. df.filter('DuNo > 0')
D. df.loc('DuNo > 0')

### Câu 38

Bảng lịch tháng là chuẩn và bảng `dư nợ` bị thiếu một vài tháng. Muốn giữ đủ mọi tháng, nên ghép thế nào?

A. Left merge từ bảng lịch sang bảng chỉ tiêu
B. Inner merge để loại tháng thiếu
C. drop_duplicates trên cả hai bảng
D. Nối cột bất kể khóa

### Câu 39

Mô hình `dư nợ` có sai số train thấp nhưng test cao. Bước chẩn đoán hợp lý đầu tiên là gì?

A. Báo cáo điểm train làm kết quả cuối
B. Xóa toàn bộ test
C. Tăng độ sâu mô hình ngay
D. Kiểm tra overfit, rò rỉ dữ liệu và cách chia mẫu

### Câu 40

Muốn tạo đặc trưng quý từ cột ngày `Ngay`, thao tác nào hợp lý?

A. Ép ngày thành nhãn dự đoán
B. Xóa cột ngày trước khi kiểm tra
C. Phân tích cột ngày rồi trích xuất quý
D. Sắp xếp chuỗi rồi lấy ký tự cuối
