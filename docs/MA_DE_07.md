# MA_DE_07 – Đề thực hành Khoa học dữ liệu với Python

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

Cho x = 43, y = 7. Kết quả của `x // y` là gì?

A. 1
B. 7
C. 6
D. 6.142857142857143

### Câu 2

Mã vùng của khách hàng được lưu bằng chuỗi "071". Kiểu dữ liệu nào giữ được số 0 ở đầu?

A. int
B. str
C. float
D. bool

### Câu 3

Với `a = [5, 10, 15, 20]`, biểu thức `a[1:3]` trả về gì?

A. [10, 15]
B. [5, 10]
C. [10, 15, 20]
D. [15, 20]

### Câu 4

Trong Python, cấu trúc nào ánh xạ tên chỉ tiêu sang giá trị trong bộ dữ liệu chi phí?

A. tuple
B. set
C. range
D. dict

### Câu 5

Hàm nào chuyển số lượng giao dịch 7 từ chuỗi sang số nguyên?

A. str()
B. list()
C. int()
D. bool()

### Câu 6

Với `import numpy as np`, phép cộng hai mảng cùng kích thước mặc định thực hiện thế nào?

A. Nối hai mảng thành chuỗi
B. Cộng từng phần tử
C. Luôn nhân ma trận
D. Cộng tổng toàn mảng thành một số

### Câu 7

Mảng có 2 hàng và 7 cột có `shape` nào?

A. (2, 7)
B. (7, 2)
C. (14,)
D. (2, 8)

### Câu 8

Trong pandas, chọn dòng thứ hai theo vị trí dùng biểu thức nào?

A. df.iloc[2]
B. df.loc[1]
C. df.row(1)
D. df.iloc[1]

### Câu 9

Cho `a = np.array([5, 10, 15])`. Giá trị của `a + 2` là gì?

A. [5, 10, 15, 2]
B. [7]
C. [7, 12, 17]
D. 2

### Câu 10

Với `a = np.array([5, 10, 15, 20])`, kết quả của `a[a > 12]` là gì?

A. [5, 10]
B. [15, 20]
C. [12]
D. 4

### Câu 11

Muốn đếm số dòng theo từng nhóm `Tuyen` trong dữ liệu chi phí, chọn biểu thức nào?

A. df.groupby('Tuyen').size()
B. df.sort_values().size()
C. df.dropna().count()
D. df.iloc.groupby().sum()

### Câu 12

Muốn đếm số lần xuất hiện của từng loại giao dịch trong cột `Loai`, dùng gì?

A. df['Loai'].mean()
B. df['Loai'].sort_index()
C. df['Loai'].isna()
D. df['Loai'].value_counts()

### Câu 13

Cột `ChiPhi` có giá trị thiếu; muốn thay bằng trung vị của chính cột, dùng lệnh nào?

A. df.drop_duplicates()
B. df['ChiPhi'].sort_values()
C. df['ChiPhi'].fillna(df['ChiPhi'].median())
D. df.fillna(method='backfill')

### Câu 14

Sắp xếp DataFrame theo `ChiPhi` từ lớn xuống nhỏ, tham số nào cần đặt?

A. ascending=True
B. ascending=False
C. inplace=False
D. axis=1

### Câu 15

Tính tổng `ChiPhi` theo từng nhóm `Tuyen`, chuỗi thao tác nào đúng?

A. df.groupby('Tuyen')['ChiPhi'].sum()
B. df.sum(by='Tuyen')
C. df['Tuyen'].groupby().mean()
D. df.sort_values('Tuyen').sum()

### Câu 16

Hai bảng có chung khóa `MaDon`; muốn ghép các dòng có khóa khớp, dùng gì?

A. pd.concat(a, b, on='MaDon')
B. a.append(b, key='MaDon')
C. pd.join(a, b, how='filter')
D. pd.merge(a, b, on='MaDon')

### Câu 17

Đổi tên cột `DT` thành `ChiPhi` trong pandas, dùng gì?

A. df.columns('DT', 'ChiPhi')
B. df.replace('DT', 'ChiPhi')
C. df.rename(columns={'DT': 'ChiPhi'})
D. df.set_index('ChiPhi')

### Câu 18

Khi đọc CSV có cột ngày `Ngay`, tham số nào giúp phân tích cột đó thành ngày?

A. date=True
B. parse_dates=['Ngay']
C. index_col='Ngay'
D. dtype='datetime'

### Câu 19

Bảng ghi giao dịch bị lặp nguyên dòng; lệnh nào loại các dòng trùng?

A. df.drop_duplicates()
B. df.dropna()
C. df.unique()
D. df.sort_values()

### Câu 20

Ghép hai DataFrame có cùng cấu trúc và cần nối thêm các dòng, chọn thao tác nào?

A. pd.merge(a, b, on='index')
B. a.groupby(b)
C. pd.join(a, b, how='append')
D. pd.concat([a, b], ignore_index=True)

### Câu 21

Biểu diễn `chi phí` theo tháng để thấy xu hướng thời gian, nên chọn biểu đồ nào?

A. Biểu đồ tròn
B. Biểu đồ hộp
C. Biểu đồ đường
D. Biểu đồ phân tán

### Câu 22

So sánh tổng `chi phí` giữa 4 nhóm trong cùng một quý, biểu đồ nào phù hợp?

A. Biểu đồ đường nhiều trục
B. Biểu đồ cột
C. Biểu đồ phân tán
D. Biểu đồ hộp

### Câu 23

Muốn xem mối liên hệ giữa thu nhập và `chi phí` của các hộ, dùng biểu đồ nào?

A. Biểu đồ phân tán
B. Biểu đồ tròn
C. Biểu đồ đường theo danh mục
D. Biểu đồ cột đơn

### Câu 24

Trong Matplotlib, đặt nhãn trục tung cho đại lượng `chi phí` bằng phương thức nào?

A. plt.xlabel()
B. plt.legend()
C. plt.xticks()
D. plt.ylabel()

### Câu 25

Mô hình dự báo `chi phí` có điểm train cao nhưng test thấp. Hiện tượng nào có khả năng xảy ra?

A. Thiếu dữ liệu kiểm tra
B. Chuẩn hóa thành công
C. Quá khớp (overfitting)
D. Mô hình chưa được fit

### Câu 26

Mục tiêu là dự đoán giá trị số liên tục của `chi phí`; đây là dạng bài nào?

A. Phân loại
B. Hồi quy
C. Phân cụm
D. Giảm chiều

### Câu 27

Mục tiêu dự đoán khách hàng có/không rời dịch vụ; đây là dạng bài nào?

A. Phân loại nhị phân
B. Hồi quy nhiều biến
C. Phân cụm
D. Giảm chiều

### Câu 28

Trong scikit-learn, phương thức nào học tham số từ tập huấn luyện?

A. model.predict(X_train)
B. model.transform(y_test)
C. model.score(y_train, X_train)
D. model.fit(X_train, y_train)

### Câu 29

Sau khi huấn luyện, phương thức nào tạo dự đoán cho bộ đặc trưng mới?

A. model.fit(X_new)
B. model.train(X_new)
C. model.predict(X_new)
D. model.label(X_new)

### Câu 30

Vì sao chỉ fit bộ chuẩn hóa trên tập train rồi mới biến đổi tập test?

A. Để làm tăng số dòng dữ liệu
B. Để tránh rò rỉ thông tin từ tập kiểm tra
C. Để bỏ qua tập huấn luyện
D. Để biến nhãn thành đặc trưng

### Câu 31

Bộ phân loại bỏ sót nhiều khách hàng thực sự rời dịch vụ. Chỉ số nào đánh giá khả năng bắt đúng nhóm này?

A. Recall của lớp rời dịch vụ
B. R² của biến liên tục
C. MAE trên train
D. Số cụm K

### Câu 32

Với nhãn mất cân bằng mạnh, vì sao accuracy có thể gây hiểu nhầm?

A. Accuracy luôn bằng recall
B. Accuracy chỉ dùng cho hồi quy
C. Accuracy bỏ qua mọi dự đoán đúng
D. Dự đoán toàn lớp đa số vẫn có thể cho accuracy cao

### Câu 33

Dùng kiểm định chéo trên tập huấn luyện chủ yếu để làm gì?

A. Thay thế hoàn toàn tập kiểm tra cuối
B. Tạo thêm nhãn thực
C. Ước lượng độ ổn định và chọn cấu hình mô hình
D. Xóa các đặc trưng tương quan

### Câu 34

Dữ liệu `chi phí` có một giá trị cực lớn; thống kê nào thường ít nhạy với ngoại lệ hơn trung bình?

A. Trung bình
B. Trung vị
C. Tổng
D. Phương sai

### Câu 35

Cây quyết định quá sâu đang overfit. Điều chỉnh nào thường giúp giảm độ phức tạp?

A. Giảm max_depth
B. Tăng số chiều mục tiêu
C. Bỏ tập kiểm tra
D. Đặt max_depth lớn hơn

### Câu 36

Dự báo `chi phí` tháng kế tiếp; cách chia nào tránh dùng tương lai để dự đoán quá khứ?

A. Xáo trộn ngẫu nhiên mọi tháng
B. Train bằng dữ liệu tháng sau
C. Đưa nhãn test vào đặc trưng
D. Chia theo thời gian, train ở giai đoạn trước và test ở giai đoạn sau

### Câu 37

Lọc dòng có `ChiPhi > 0` trong pandas, biểu thức nào dùng Boolean mask đúng?

A. df['ChiPhi' > 0]
B. df.filter('ChiPhi > 0')
C. df[df['ChiPhi'] > 0]
D. df.loc('ChiPhi > 0')

### Câu 38

Bảng lịch tháng là chuẩn và bảng `chi phí` bị thiếu một vài tháng. Muốn giữ đủ mọi tháng, nên ghép thế nào?

A. Inner merge để loại tháng thiếu
B. Left merge từ bảng lịch sang bảng chỉ tiêu
C. drop_duplicates trên cả hai bảng
D. Nối cột bất kể khóa

### Câu 39

Mô hình `chi phí` có sai số train thấp nhưng test cao. Bước chẩn đoán hợp lý đầu tiên là gì?

A. Kiểm tra overfit, rò rỉ dữ liệu và cách chia mẫu
B. Báo cáo điểm train làm kết quả cuối
C. Xóa toàn bộ test
D. Tăng độ sâu mô hình ngay

### Câu 40

Muốn tạo đặc trưng quý từ cột ngày `Ngay`, thao tác nào hợp lý?

A. Ép ngày thành nhãn dự đoán
B. Xóa cột ngày trước khi kiểm tra
C. Sắp xếp chuỗi rồi lấy ký tự cuối
D. Phân tích cột ngày rồi trích xuất quý
