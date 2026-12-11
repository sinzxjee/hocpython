# MA_DE_05 – Đề thực hành Khoa học dữ liệu với Python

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

Cho x = 29, y = 5. Kết quả của `x // y` là gì?

A. 5
B. 4
C. 6
D. 5.8

### Câu 2

Mã vùng của khách hàng được lưu bằng chuỗi "051". Kiểu dữ liệu nào giữ được số 0 ở đầu?

A. int
B. float
C. bool
D. str

### Câu 3

Với `a = [3, 7, 11, 15]`, biểu thức `a[1:3]` trả về gì?

A. [3, 7]
B. [7, 11, 15]
C. [7, 11]
D. [11, 15]

### Câu 4

Trong Python, cấu trúc nào ánh xạ tên chỉ tiêu sang giá trị trong bộ dữ liệu doanh thu?

A. tuple
B. dict
C. set
D. range

### Câu 5

Hàm nào chuyển số lượng giao dịch 5 từ chuỗi sang số nguyên?

A. int()
B. str()
C. list()
D. bool()

### Câu 6

Với `import numpy as np`, phép cộng hai mảng cùng kích thước mặc định thực hiện thế nào?

A. Nối hai mảng thành chuỗi
B. Luôn nhân ma trận
C. Cộng tổng toàn mảng thành một số
D. Cộng từng phần tử

### Câu 7

Mảng có 2 hàng và 5 cột có `shape` nào?

A. (5, 2)
B. (10,)
C. (2, 5)
D. (2, 6)

### Câu 8

Trong pandas, chọn dòng thứ hai theo vị trí dùng biểu thức nào?

A. df.iloc[2]
B. df.iloc[1]
C. df.loc[1]
D. df.row(1)

### Câu 9

Cho `a = np.array([3, 7, 11])`. Giá trị của `a + 2` là gì?

A. [5, 9, 13]
B. [3, 7, 11, 2]
C. [5]
D. 2

### Câu 10

Với `a = np.array([3, 7, 11, 15])`, kết quả của `a[a > 8]` là gì?

A. [3, 7]
B. [8]
C. 4
D. [11, 15]

### Câu 11

Muốn đếm số dòng theo từng nhóm `KhuVuc` trong dữ liệu doanh thu, chọn biểu thức nào?

A. df.sort_values().size()
B. df.dropna().count()
C. df.groupby('KhuVuc').size()
D. df.iloc.groupby().sum()

### Câu 12

Muốn đếm số lần xuất hiện của từng loại giao dịch trong cột `Loai`, dùng gì?

A. df['Loai'].mean()
B. df['Loai'].value_counts()
C. df['Loai'].sort_index()
D. df['Loai'].isna()

### Câu 13

Cột `DoanhThu` có giá trị thiếu; muốn thay bằng trung vị của chính cột, dùng lệnh nào?

A. df['DoanhThu'].fillna(df['DoanhThu'].median())
B. df.drop_duplicates()
C. df['DoanhThu'].sort_values()
D. df.fillna(method='backfill')

### Câu 14

Sắp xếp DataFrame theo `DoanhThu` từ lớn xuống nhỏ, tham số nào cần đặt?

A. ascending=True
B. inplace=False
C. axis=1
D. ascending=False

### Câu 15

Tính tổng `DoanhThu` theo từng nhóm `KhuVuc`, chuỗi thao tác nào đúng?

A. df.sum(by='KhuVuc')
B. df['KhuVuc'].groupby().mean()
C. df.groupby('KhuVuc')['DoanhThu'].sum()
D. df.sort_values('KhuVuc').sum()

### Câu 16

Hai bảng có chung khóa `MaDon`; muốn ghép các dòng có khóa khớp, dùng gì?

A. pd.concat(a, b, on='MaDon')
B. pd.merge(a, b, on='MaDon')
C. a.append(b, key='MaDon')
D. pd.join(a, b, how='filter')

### Câu 17

Đổi tên cột `DT` thành `DoanhThu` trong pandas, dùng gì?

A. df.rename(columns={'DT': 'DoanhThu'})
B. df.columns('DT', 'DoanhThu')
C. df.replace('DT', 'DoanhThu')
D. df.set_index('DoanhThu')

### Câu 18

Khi đọc CSV có cột ngày `Ngay`, tham số nào giúp phân tích cột đó thành ngày?

A. date=True
B. index_col='Ngay'
C. dtype='datetime'
D. parse_dates=['Ngay']

### Câu 19

Bảng ghi giao dịch bị lặp nguyên dòng; lệnh nào loại các dòng trùng?

A. df.dropna()
B. df.unique()
C. df.drop_duplicates()
D. df.sort_values()

### Câu 20

Ghép hai DataFrame có cùng cấu trúc và cần nối thêm các dòng, chọn thao tác nào?

A. pd.merge(a, b, on='index')
B. pd.concat([a, b], ignore_index=True)
C. a.groupby(b)
D. pd.join(a, b, how='append')

### Câu 21

Biểu diễn `doanh thu` theo tháng để thấy xu hướng thời gian, nên chọn biểu đồ nào?

A. Biểu đồ đường
B. Biểu đồ tròn
C. Biểu đồ hộp
D. Biểu đồ phân tán

### Câu 22

So sánh tổng `doanh thu` giữa 4 nhóm trong cùng một quý, biểu đồ nào phù hợp?

A. Biểu đồ đường nhiều trục
B. Biểu đồ phân tán
C. Biểu đồ hộp
D. Biểu đồ cột

### Câu 23

Muốn xem mối liên hệ giữa thu nhập và `doanh thu` của các hộ, dùng biểu đồ nào?

A. Biểu đồ tròn
B. Biểu đồ đường theo danh mục
C. Biểu đồ phân tán
D. Biểu đồ cột đơn

### Câu 24

Trong Matplotlib, đặt nhãn trục tung cho đại lượng `doanh thu` bằng phương thức nào?

A. plt.xlabel()
B. plt.ylabel()
C. plt.legend()
D. plt.xticks()

### Câu 25

Mô hình dự báo `doanh thu` có điểm train cao nhưng test thấp. Hiện tượng nào có khả năng xảy ra?

A. Quá khớp (overfitting)
B. Thiếu dữ liệu kiểm tra
C. Chuẩn hóa thành công
D. Mô hình chưa được fit

### Câu 26

Mục tiêu là dự đoán giá trị số liên tục của `doanh thu`; đây là dạng bài nào?

A. Phân loại
B. Phân cụm
C. Giảm chiều
D. Hồi quy

### Câu 27

Mục tiêu dự đoán khách hàng có/không rời dịch vụ; đây là dạng bài nào?

A. Hồi quy nhiều biến
B. Phân cụm
C. Phân loại nhị phân
D. Giảm chiều

### Câu 28

Trong scikit-learn, phương thức nào học tham số từ tập huấn luyện?

A. model.predict(X_train)
B. model.fit(X_train, y_train)
C. model.transform(y_test)
D. model.score(y_train, X_train)

### Câu 29

Sau khi huấn luyện, phương thức nào tạo dự đoán cho bộ đặc trưng mới?

A. model.predict(X_new)
B. model.fit(X_new)
C. model.train(X_new)
D. model.label(X_new)

### Câu 30

Vì sao chỉ fit bộ chuẩn hóa trên tập train rồi mới biến đổi tập test?

A. Để làm tăng số dòng dữ liệu
B. Để bỏ qua tập huấn luyện
C. Để biến nhãn thành đặc trưng
D. Để tránh rò rỉ thông tin từ tập kiểm tra

### Câu 31

Bộ phân loại bỏ sót nhiều khách hàng thực sự rời dịch vụ. Chỉ số nào đánh giá khả năng bắt đúng nhóm này?

A. R² của biến liên tục
B. MAE trên train
C. Recall của lớp rời dịch vụ
D. Số cụm K

### Câu 32

Với nhãn mất cân bằng mạnh, vì sao accuracy có thể gây hiểu nhầm?

A. Accuracy luôn bằng recall
B. Dự đoán toàn lớp đa số vẫn có thể cho accuracy cao
C. Accuracy chỉ dùng cho hồi quy
D. Accuracy bỏ qua mọi dự đoán đúng

### Câu 33

Dùng kiểm định chéo trên tập huấn luyện chủ yếu để làm gì?

A. Ước lượng độ ổn định và chọn cấu hình mô hình
B. Thay thế hoàn toàn tập kiểm tra cuối
C. Tạo thêm nhãn thực
D. Xóa các đặc trưng tương quan

### Câu 34

Dữ liệu `doanh thu` có một giá trị cực lớn; thống kê nào thường ít nhạy với ngoại lệ hơn trung bình?

A. Trung bình
B. Tổng
C. Phương sai
D. Trung vị

### Câu 35

Cây quyết định quá sâu đang overfit. Điều chỉnh nào thường giúp giảm độ phức tạp?

A. Tăng số chiều mục tiêu
B. Bỏ tập kiểm tra
C. Giảm max_depth
D. Đặt max_depth lớn hơn

### Câu 36

Dự báo `doanh thu` tháng kế tiếp; cách chia nào tránh dùng tương lai để dự đoán quá khứ?

A. Xáo trộn ngẫu nhiên mọi tháng
B. Chia theo thời gian, train ở giai đoạn trước và test ở giai đoạn sau
C. Train bằng dữ liệu tháng sau
D. Đưa nhãn test vào đặc trưng

### Câu 37

Lọc dòng có `DoanhThu > 0` trong pandas, biểu thức nào dùng Boolean mask đúng?

A. df[df['DoanhThu'] > 0]
B. df['DoanhThu' > 0]
C. df.filter('DoanhThu > 0')
D. df.loc('DoanhThu > 0')

### Câu 38

Bảng lịch tháng là chuẩn và bảng `doanh thu` bị thiếu một vài tháng. Muốn giữ đủ mọi tháng, nên ghép thế nào?

A. Inner merge để loại tháng thiếu
B. drop_duplicates trên cả hai bảng
C. Nối cột bất kể khóa
D. Left merge từ bảng lịch sang bảng chỉ tiêu

### Câu 39

Mô hình `doanh thu` có sai số train thấp nhưng test cao. Bước chẩn đoán hợp lý đầu tiên là gì?

A. Báo cáo điểm train làm kết quả cuối
B. Xóa toàn bộ test
C. Kiểm tra overfit, rò rỉ dữ liệu và cách chia mẫu
D. Tăng độ sâu mô hình ngay

### Câu 40

Muốn tạo đặc trưng quý từ cột ngày `Ngay`, thao tác nào hợp lý?

A. Ép ngày thành nhãn dự đoán
B. Phân tích cột ngày rồi trích xuất quý
C. Xóa cột ngày trước khi kiểm tra
D. Sắp xếp chuỗi rồi lấy ký tự cuối
