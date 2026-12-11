# MA_DE_08 – Đề thực hành Khoa học dữ liệu với Python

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

Cho x = 59, y = 8. Kết quả của `x // y` là gì?

A. 3
B. 8
C. 7.375
D. 7

### Câu 2

Mã vùng của khách hàng được lưu bằng chuỗi "081". Kiểu dữ liệu nào giữ được số 0 ở đầu?

A. int
B. float
C. str
D. bool

### Câu 3

Với `a = [6, 12, 18, 24]`, biểu thức `a[1:3]` trả về gì?

A. [6, 12]
B. [12, 18]
C. [12, 18, 24]
D. [18, 24]

### Câu 4

Trong Python, cấu trúc nào ánh xạ tên chỉ tiêu sang giá trị trong bộ dữ liệu chi tiêu?

A. dict
B. tuple
C. set
D. range

### Câu 5

Hàm nào chuyển số lượng giao dịch 8 từ chuỗi sang số nguyên?

A. str()
B. list()
C. bool()
D. int()

### Câu 6

Với `import numpy as np`, phép cộng hai mảng cùng kích thước mặc định thực hiện thế nào?

A. Nối hai mảng thành chuỗi
B. Luôn nhân ma trận
C. Cộng từng phần tử
D. Cộng tổng toàn mảng thành một số

### Câu 7

Mảng có 2 hàng và 8 cột có `shape` nào?

A. (8, 2)
B. (2, 8)
C. (16,)
D. (2, 9)

### Câu 8

Trong pandas, chọn dòng thứ hai theo vị trí dùng biểu thức nào?

A. df.iloc[1]
B. df.iloc[2]
C. df.loc[1]
D. df.row(1)

### Câu 9

Cho `a = np.array([6, 12, 18])`. Giá trị của `a + 2` là gì?

A. [6, 12, 18, 2]
B. [8]
C. 2
D. [8, 14, 20]

### Câu 10

Với `a = np.array([6, 12, 18, 24])`, kết quả của `a[a > 15]` là gì?

A. [6, 12]
B. [15]
C. [18, 24]
D. 4

### Câu 11

Muốn đếm số dòng theo từng nhóm `NhomHo` trong dữ liệu chi tiêu, chọn biểu thức nào?

A. df.sort_values().size()
B. df.groupby('NhomHo').size()
C. df.dropna().count()
D. df.iloc.groupby().sum()

### Câu 12

Muốn đếm số lần xuất hiện của từng loại giao dịch trong cột `Loai`, dùng gì?

A. df['Loai'].value_counts()
B. df['Loai'].mean()
C. df['Loai'].sort_index()
D. df['Loai'].isna()

### Câu 13

Cột `ChiTieu` có giá trị thiếu; muốn thay bằng trung vị của chính cột, dùng lệnh nào?

A. df.drop_duplicates()
B. df['ChiTieu'].sort_values()
C. df.fillna(method='backfill')
D. df['ChiTieu'].fillna(df['ChiTieu'].median())

### Câu 14

Sắp xếp DataFrame theo `ChiTieu` từ lớn xuống nhỏ, tham số nào cần đặt?

A. ascending=True
B. inplace=False
C. ascending=False
D. axis=1

### Câu 15

Tính tổng `ChiTieu` theo từng nhóm `NhomHo`, chuỗi thao tác nào đúng?

A. df.sum(by='NhomHo')
B. df.groupby('NhomHo')['ChiTieu'].sum()
C. df['NhomHo'].groupby().mean()
D. df.sort_values('NhomHo').sum()

### Câu 16

Hai bảng có chung khóa `MaDon`; muốn ghép các dòng có khóa khớp, dùng gì?

A. pd.merge(a, b, on='MaDon')
B. pd.concat(a, b, on='MaDon')
C. a.append(b, key='MaDon')
D. pd.join(a, b, how='filter')

### Câu 17

Đổi tên cột `DT` thành `ChiTieu` trong pandas, dùng gì?

A. df.columns('DT', 'ChiTieu')
B. df.replace('DT', 'ChiTieu')
C. df.set_index('ChiTieu')
D. df.rename(columns={'DT': 'ChiTieu'})

### Câu 18

Khi đọc CSV có cột ngày `Ngay`, tham số nào giúp phân tích cột đó thành ngày?

A. date=True
B. index_col='Ngay'
C. parse_dates=['Ngay']
D. dtype='datetime'

### Câu 19

Bảng ghi giao dịch bị lặp nguyên dòng; lệnh nào loại các dòng trùng?

A. df.dropna()
B. df.drop_duplicates()
C. df.unique()
D. df.sort_values()

### Câu 20

Ghép hai DataFrame có cùng cấu trúc và cần nối thêm các dòng, chọn thao tác nào?

A. pd.concat([a, b], ignore_index=True)
B. pd.merge(a, b, on='index')
C. a.groupby(b)
D. pd.join(a, b, how='append')

### Câu 21

Biểu diễn `chi tiêu` theo tháng để thấy xu hướng thời gian, nên chọn biểu đồ nào?

A. Biểu đồ tròn
B. Biểu đồ hộp
C. Biểu đồ phân tán
D. Biểu đồ đường

### Câu 22

So sánh tổng `chi tiêu` giữa 4 nhóm trong cùng một quý, biểu đồ nào phù hợp?

A. Biểu đồ đường nhiều trục
B. Biểu đồ phân tán
C. Biểu đồ cột
D. Biểu đồ hộp

### Câu 23

Muốn xem mối liên hệ giữa thu nhập và `chi tiêu` của các hộ, dùng biểu đồ nào?

A. Biểu đồ tròn
B. Biểu đồ phân tán
C. Biểu đồ đường theo danh mục
D. Biểu đồ cột đơn

### Câu 24

Trong Matplotlib, đặt nhãn trục tung cho đại lượng `chi tiêu` bằng phương thức nào?

A. plt.ylabel()
B. plt.xlabel()
C. plt.legend()
D. plt.xticks()

### Câu 25

Mô hình dự báo `chi tiêu` có điểm train cao nhưng test thấp. Hiện tượng nào có khả năng xảy ra?

A. Thiếu dữ liệu kiểm tra
B. Chuẩn hóa thành công
C. Mô hình chưa được fit
D. Quá khớp (overfitting)

### Câu 26

Mục tiêu là dự đoán giá trị số liên tục của `chi tiêu`; đây là dạng bài nào?

A. Phân loại
B. Phân cụm
C. Hồi quy
D. Giảm chiều

### Câu 27

Mục tiêu dự đoán khách hàng có/không rời dịch vụ; đây là dạng bài nào?

A. Hồi quy nhiều biến
B. Phân loại nhị phân
C. Phân cụm
D. Giảm chiều

### Câu 28

Trong scikit-learn, phương thức nào học tham số từ tập huấn luyện?

A. model.fit(X_train, y_train)
B. model.predict(X_train)
C. model.transform(y_test)
D. model.score(y_train, X_train)

### Câu 29

Sau khi huấn luyện, phương thức nào tạo dự đoán cho bộ đặc trưng mới?

A. model.fit(X_new)
B. model.train(X_new)
C. model.label(X_new)
D. model.predict(X_new)

### Câu 30

Vì sao chỉ fit bộ chuẩn hóa trên tập train rồi mới biến đổi tập test?

A. Để làm tăng số dòng dữ liệu
B. Để bỏ qua tập huấn luyện
C. Để tránh rò rỉ thông tin từ tập kiểm tra
D. Để biến nhãn thành đặc trưng

### Câu 31

Bộ phân loại bỏ sót nhiều khách hàng thực sự rời dịch vụ. Chỉ số nào đánh giá khả năng bắt đúng nhóm này?

A. R² của biến liên tục
B. Recall của lớp rời dịch vụ
C. MAE trên train
D. Số cụm K

### Câu 32

Với nhãn mất cân bằng mạnh, vì sao accuracy có thể gây hiểu nhầm?

A. Dự đoán toàn lớp đa số vẫn có thể cho accuracy cao
B. Accuracy luôn bằng recall
C. Accuracy chỉ dùng cho hồi quy
D. Accuracy bỏ qua mọi dự đoán đúng

### Câu 33

Dùng kiểm định chéo trên tập huấn luyện chủ yếu để làm gì?

A. Thay thế hoàn toàn tập kiểm tra cuối
B. Tạo thêm nhãn thực
C. Xóa các đặc trưng tương quan
D. Ước lượng độ ổn định và chọn cấu hình mô hình

### Câu 34

Dữ liệu `chi tiêu` có một giá trị cực lớn; thống kê nào thường ít nhạy với ngoại lệ hơn trung bình?

A. Trung bình
B. Tổng
C. Trung vị
D. Phương sai

### Câu 35

Cây quyết định quá sâu đang overfit. Điều chỉnh nào thường giúp giảm độ phức tạp?

A. Tăng số chiều mục tiêu
B. Giảm max_depth
C. Bỏ tập kiểm tra
D. Đặt max_depth lớn hơn

### Câu 36

Dự báo `chi tiêu` tháng kế tiếp; cách chia nào tránh dùng tương lai để dự đoán quá khứ?

A. Chia theo thời gian, train ở giai đoạn trước và test ở giai đoạn sau
B. Xáo trộn ngẫu nhiên mọi tháng
C. Train bằng dữ liệu tháng sau
D. Đưa nhãn test vào đặc trưng

### Câu 37

Lọc dòng có `ChiTieu > 0` trong pandas, biểu thức nào dùng Boolean mask đúng?

A. df['ChiTieu' > 0]
B. df.filter('ChiTieu > 0')
C. df.loc('ChiTieu > 0')
D. df[df['ChiTieu'] > 0]

### Câu 38

Bảng lịch tháng là chuẩn và bảng `chi tiêu` bị thiếu một vài tháng. Muốn giữ đủ mọi tháng, nên ghép thế nào?

A. Inner merge để loại tháng thiếu
B. drop_duplicates trên cả hai bảng
C. Left merge từ bảng lịch sang bảng chỉ tiêu
D. Nối cột bất kể khóa

### Câu 39

Mô hình `chi tiêu` có sai số train thấp nhưng test cao. Bước chẩn đoán hợp lý đầu tiên là gì?

A. Báo cáo điểm train làm kết quả cuối
B. Kiểm tra overfit, rò rỉ dữ liệu và cách chia mẫu
C. Xóa toàn bộ test
D. Tăng độ sâu mô hình ngay

### Câu 40

Muốn tạo đặc trưng quý từ cột ngày `Ngay`, thao tác nào hợp lý?

A. Phân tích cột ngày rồi trích xuất quý
B. Ép ngày thành nhãn dự đoán
C. Xóa cột ngày trước khi kiểm tra
D. Sắp xếp chuỗi rồi lấy ký tự cuối
