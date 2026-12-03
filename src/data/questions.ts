import { Question } from '../types/quiz';

export const INITIAL_QUESTIONS: Question[] = [
  {
    id: 'DTTV-001',
    number: 1,
    question: 'Chuột nhà có bộ NST 2n=40. Ở giai đoạn prophase I của Meiosis, có bao nhiêu chromatid?',
    options: [
      { label: 'A', text: '40' },
      { label: 'B', text: '60' },
      { label: 'C', text: '80' },
      { label: 'D', text: 'Tất cả đều sai.' }
    ],
    correctAnswer: 'C',
    explanation: 'Ở prophase I có 40 NST, mỗi NST đã nhân đôi ở kỳ trung gian nên gồm 2 chromatid: 40 × 2 = 80 chromatid.',
    topic: 'Phân bào & Nhiễm sắc thể',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'calculation'
  },
  {
    id: 'DTTV-002',
    number: 2,
    question: 'Các thông số đặc trưng cho quần thể là:',
    options: [
      { label: 'A', text: 'Tần số allele.' },
      { label: 'B', text: 'Tần số kiểu gen.' },
      { label: 'C', text: 'Cả 2 thông số trên.' },
      { label: 'D', text: 'Các thông số trên không liên quan đến quần thể.' }
    ],
    correctAnswer: 'C',
    explanation: 'Vốn gen của quần thể được mô tả bằng hai thông số: tần số allele và tần số kiểu gen.',
    topic: 'Di truyền quần thể',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-003',
    number: 3,
    question: 'Chúng ta quan tâm đến di truyền quần thể vì?',
    options: [
      { label: 'A', text: 'Trong lĩnh vực nông nghiệp tính đặc trưng là mỗi một cá thể chứ không phải là cả một quần thể.' },
      { label: 'B', text: 'Các đối tượng giống, cây trồng trong nông nghiệp thường không là cá thể ở trạng thái riêng lẻ mà tập hợp thành quần thể.' },
      { label: 'C', text: 'Không câu nào đúng.' }
    ],
    correctAnswer: 'B',
    explanation: 'Giống và cây trồng thường tồn tại thành quần thể (ruộng, dòng, giống) chứ không phải cá thể riêng lẻ, nên cần học di truyền quần thể.',
    topic: 'Di truyền quần thể',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-004',
    number: 4,
    question: 'Chuột nhà có bộ NST 2n=40. Ở giai đoạn prophase II của Meiosis, có bao nhiêu chromatid?',
    options: [
      { label: 'A', text: '40' },
      { label: 'B', text: '60' },
      { label: 'C', text: '80' },
      { label: 'D', text: '20' }
    ],
    correctAnswer: 'A',
    explanation: 'Sau giảm phân I, tế bào đơn bội n = 20 NST kép. Mỗi NST kép có 2 chromatid nên có 20 × 2 = 40 chromatid.',
    topic: 'Phân bào & Nhiễm sắc thể',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'calculation'
  },
  {
    id: 'DTTV-005',
    number: 5,
    question: 'Kary Mullis phát minh ra máy PCR vào năm nào?',
    options: [
      { label: 'A', text: '1986' },
      { label: 'B', text: '1985' },
      { label: 'C', text: '1990' },
      { label: 'D', text: '1993' }
    ],
    correctAnswer: 'B',
    explanation: 'Giáo trình ghi Kary Mullis phát minh phương pháp PCR năm 1985 (ông nhận giải Nobel Hóa học năm 1993).',
    topic: 'Kỹ thuật di truyền',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-006',
    number: 6,
    question: 'Năng suất cây trồng là:',
    options: [
      { label: 'A', text: 'Tính trạng số lượng do nhiều gen qui định, ít chịu tác động của môi trường ngoại cảnh.' },
      { label: 'B', text: 'Tính trạng chất lượng, do một hoặc vài gen quy định.' },
      { label: 'C', text: 'Tính trạng số lượng do nhiều gen qui định, chịu nhiều tác động của môi trường ngoại cảnh.' },
      { label: 'D', text: 'Không câu nào đúng.' }
    ],
    correctAnswer: 'C',
    explanation: 'Năng suất là tính trạng số lượng, do nhiều gen quy định và chịu nhiều ảnh hưởng của môi trường.',
    topic: 'Di truyền tế bào chất & Tính trạng số lượng',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-007',
    number: 7,
    question: 'Enzyme Taq polymerase được trích từ:',
    options: [
      { label: 'A', text: 'Virus.' },
      { label: 'B', text: 'Phage.' },
      { label: 'C', text: 'Vi khuẩn' },
      { label: 'D', text: 'Tảo lam.' }
    ],
    correctAnswer: 'C',
    explanation: 'Taq polymerase chiết từ vi khuẩn chịu nhiệt Thermus aquaticus sống ở suối nước nóng, bền với nhiệt độ cao nên dùng được trong PCR.',
    topic: 'Kỹ thuật di truyền',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-008',
    number: 8,
    question: 'Allele:',
    options: [
      { label: 'A', text: 'Là trạng thái biểu hiện khác của gen, hình thành do tương tác gen.' },
      { label: 'B', text: 'Là trạng thái biểu hiện khác của gen, hình thành do lai các cá thể với nhau.' },
      { label: 'C', text: 'Là trạng thái biểu hiện khác của gen cùng locus, hình thành do đột biến.' },
      { label: 'D', text: 'Tất cả đều đúng.' }
    ],
    correctAnswer: 'C',
    explanation: 'Allele là các dạng khác nhau của cùng một gen ở cùng locus, phát sinh do đột biến. Tương tác gen và lai không tạo ra allele mới.',
    topic: 'Quy luật di truyền & Tương tác gen',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-009',
    number: 9,
    question: 'Kiểu hình:',
    options: [
      { label: 'A', text: 'Là toàn bộ tập hợp các tính trạng mà con người mong muốn đạt được.' },
      { label: 'B', text: 'Là kết quả biểu hiện của kiểu gen dưới tác động của yếu tố môi trường.' },
      { label: 'C', text: 'Cả A & B.' }
    ],
    correctAnswer: 'B',
    explanation: 'Kiểu hình = kết quả biểu hiện của kiểu gen trong điều kiện môi trường cụ thể. Phương án A không phải định nghĩa.',
    topic: 'Quy luật di truyền & Tương tác gen',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-010',
    number: 10,
    question: 'Đồng hợp tử tại cơ thể lưỡng bội:',
    options: [
      { label: 'A', text: 'Là khi 2 gen cùng tham gia vào việc hình thành một tính trạng.' },
      { label: 'B', text: 'Là khái niệm Mendel đã dùng để gọi các nhân tố di truyền.' },
      { label: 'C', text: 'Khi các gen – allele thuộc cùng một locus trên cặp NST tương đồng ở vào trạng thái giống nhau.' }
    ],
    correctAnswer: 'C',
    explanation: 'Đồng hợp tử là hai allele ở cùng locus trên cặp NST tương đồng giống nhau (AA hoặc aa).',
    topic: 'Quy luật di truyền & Tương tác gen',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-011',
    number: 11,
    question: 'Các cá thể dị hợp tử có:',
    options: [
      { label: 'A', text: 'Các gen ở vào trạng thái đồng hợp tử, biểu hiện ưu thế lai mạnh.' },
      { label: 'B', text: 'Các cá thể có kiểu di truyền mềm dẻo dễ thích nghi với điều kiện ngoại cảnh.' },
      { label: 'C', text: 'Đây là kiểu gen phổ biến ở quần thể tự thụ.' },
      { label: 'D', text: 'Tất cả đều đúng.' }
    ],
    correctAnswer: 'B',
    explanation: 'Cá thể dị hợp có kiểu di truyền mềm dẻo, dễ thích nghi. A sai vì nói "đồng hợp tử". C sai vì quần thể tự thụ có đa số đồng hợp.',
    topic: 'Di truyền quần thể',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-012',
    number: 12,
    question: 'Tính trạng đa gen:',
    options: [
      { label: 'A', text: 'Được hình thành do hoạt động tương hỗ của nhiều gen, do vậy ít chịu ảnh hưởng của điều kiện ngoại cảnh.' },
      { label: 'B', text: 'Được hình thành với sự hoạt động của các gen cùng allele với nhau,' },
      { label: 'C', text: 'Được hình thành do sự hoạt động tương hỗ của nhiều gene. Các gene này có thể tác động cộng gộp, tương quan trội lặn hoặc tương tác gene.' },
      { label: 'D', text: 'Tất cả đều sai.' }
    ],
    correctAnswer: 'C',
    explanation: 'Tính trạng đa gen do nhiều gen tương tác (cộng gộp, trội lặn, tương tác gen). A sai vì tính trạng đa gen chịu nhiều ảnh hưởng của môi trường.',
    topic: 'Di truyền tế bào chất & Tính trạng số lượng',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-013',
    number: 13,
    question: 'Trong phân tử DNA, G bắt cặp với C bởi......liên kết hydro.',
    options: [
      { label: 'A', text: '2' },
      { label: 'B', text: '3' },
      { label: 'C', text: '4' },
      { label: 'D', text: 'Tất cả đều sai.' }
    ],
    correctAnswer: 'B',
    explanation: 'G≡C có 3 liên kết hydro, còn A=T có 2 liên kết hydro.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-014',
    number: 14,
    question: 'Liên kết gene:',
    options: [
      { label: 'A', text: 'Là hiện tượng nhiều gene tham gia vào việc hình thành nên nhiều tính trạng.' },
      { label: 'B', text: 'Là hiện tượng nhiều gene tham gia vào việc hình thành nên một tính trạng.' },
      { label: 'C', text: 'Là hiện tượng nhiều gene cùng nằm chung nhau trên một NST và di truyền cùng nhau về các tế bào con trong quá trình phân bào.' },
      { label: 'D', text: 'Tất cả đều sai.' }
    ],
    correctAnswer: 'C',
    explanation: 'Liên kết gen là các gen nằm trên cùng một NST nên di truyền cùng nhau.',
    topic: 'Quy luật di truyền & Tương tác gen',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-015',
    number: 15,
    question: 'Kiểu gene đồng hợp tử trong quần thể tự thụ là do kết quả của quá trình.',
    options: [
      { label: 'A', text: 'Thụ phấn tự do và ngẫu nhiên giữa các cá thể.' },
      { label: 'B', text: 'Tự thụ phấn của từng cá thể.' },
      { label: 'C', text: 'Thụ phấn giữa các cá thể trong cùng một dòng thuần.' },
      { label: 'D', text: 'Theo anh/chị các ý sau là đúng: ....B,C.' }
    ],
    correctAnswer: 'D',
    explanation: 'Tự thụ phấn và thụ phấn trong cùng dòng thuần làm tăng dần tỉ lệ đồng hợp. A sai vì thụ phấn ngẫu nhiên giữa các kiểu gen khác nhau tạo ra dị hợp.',
    topic: 'Di truyền quần thể',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-016',
    number: 16,
    question: 'Cấu trúc mạch đôi song song (anti – parallel).',
    options: [
      { label: 'A', text: 'Đúng cho tất cả các phân tử DNA.' },
      { label: 'B', text: 'Đúng cho tất cả các phân tử RNA.' },
      { label: 'C', text: 'Đúng cho tất cả các protein.' },
      { label: 'D', text: 'Tất cả đều đúng.' }
    ],
    correctAnswer: 'A',
    explanation: 'Hai mạch của DNA ngược chiều nhau (5\'→3\' đối diện 3\'→5\'). RNA phần lớn là mạch đơn và protein là chuỗi polypeptide nên không có cấu trúc này.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-017',
    number: 17,
    question: 'Sản phẩm của quá trình dịch mã là protein, đây có thể là:',
    options: [
      { label: 'A', text: 'Hormone.' },
      { label: 'B', text: 'Enzyme.' },
      { label: 'C', text: 'Protein cấu trúc, vận chuyển, bảo vệ.' },
      { label: 'D', text: 'Tất cả các sản phẩm trên.' },
      { label: 'E', text: 'Không câu nào đúng.' }
    ],
    correctAnswer: 'D',
    explanation: 'Protein có thể là hormone (như insulin), enzyme, protein cấu trúc, vận chuyển hoặc bảo vệ nên cả A, B, C đều đúng.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-018',
    number: 18,
    question: 'Kết quả của quá trình phân bào giảm nhiễm của cơ thể lưỡng bội tạo ra:',
    options: [
      { label: 'A', text: '2 tế bào con có số lượng NST là n.' },
      { label: 'B', text: '4 tế bào con có số lượng NST là n.' },
      { label: 'C', text: '2 tế bào con có số lượng NST là 2n.' },
      { label: 'D', text: '4 tế bào con có số lượng NST là 2n.' },
      { label: 'E', text: 'Không câu nào đúng.' }
    ],
    correctAnswer: 'B',
    explanation: 'Giảm phân gồm 2 lần phân chia liên tiếp, từ 1 tế bào 2n tạo ra 4 tế bào con đơn bội (n).',
    topic: 'Phân bào & Nhiễm sắc thể',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-019',
    number: 19,
    question: 'Tại phân bào nguyên nhiễm:',
    options: [
      { label: 'A', text: 'Có sự bắt cặp NST tương đồng và có sự trao đổi chéo NST.' },
      { label: 'B', text: 'Không có sự bắt cặp của các NST tương đồng, không tạo đa dạng các sản phẩm của phân bào.' },
      { label: 'C', text: 'Có sự bắt cặp NST tương đồng và có sự trao đổi chéo giữa các NST tạo sự đa dạng các sản phẩm của giảm phân.' },
      { label: 'D', text: 'Tất cả đều sai.' }
    ],
    correctAnswer: 'B',
    explanation: 'Nguyên phân không có tiếp hợp và trao đổi chéo, nên các tế bào con giống nhau và giống tế bào mẹ. Tiếp hợp và trao đổi chéo chỉ có ở giảm phân.',
    topic: 'Phân bào & Nhiễm sắc thể',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-020',
    number: 20,
    question: 'Anticodon (gồm 3 nucleotide) là các vị trí đặc biệt có trên:',
    options: [
      { label: 'A', text: 'DNA.' },
      { label: 'B', text: 'mRNA.' },
      { label: 'C', text: 'rRNA.' },
      { label: 'D', text: 'tRNA.' }
    ],
    correctAnswer: 'D',
    explanation: 'Anticodon là bộ ba đối mã nằm trên tRNA, bắt cặp bổ sung với codon trên mRNA.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-021',
    number: 21,
    question: 'Quá trình phiên mã là:',
    options: [
      { label: 'A', text: 'DNA tổng hợp ra mRNA.' },
      { label: 'B', text: 'Từ DNA tổng hợp ra protein.' },
      { label: 'C', text: 'Cả A&B đều đúng.' },
      { label: 'D', text: 'Cả A&B đều sai.' }
    ],
    correctAnswer: 'A',
    explanation: 'Phiên mã là quá trình tổng hợp RNA (mRNA) theo khuôn DNA. Tổng hợp protein là dịch mã.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-022',
    number: 22,
    question: 'Sử dụng đặc điểm biến tính và hồi tính của DNA có thể áp dụng để:',
    options: [
      { label: 'A', text: 'Sao chép DNA.' },
      { label: 'B', text: 'Sao chép RNA.' },
      { label: 'C', text: 'Lai mRNA với DNA.' },
      { label: 'D', text: 'Lai mạch đơn DNA với mạch đơn DNA.' },
      { label: 'E', text: 'Theo anh/chị các ý sau đây đúng:...CD..' }
    ],
    correctAnswer: 'E',
    explanation: 'Biến tính (tách mạch) và hồi tính (bắt cặp lại) là cơ sở của kỹ thuật lai phân tử: lai mRNA với DNA và lai mạch đơn DNA với DNA.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-023',
    number: 23,
    question: 'Genome của con người có 3x10² cặp nucleotide (không rõ):',
    options: [
      { label: 'A', text: 'Đúng' },
      { label: 'B', text: 'Sai.' }
    ],
    correctAnswer: 'A',
    explanation: 'Genome người có khoảng 3 × 10⁹ cặp nucleotide (giáo trình ghi hơn 3.10⁹).',
    note: 'Đề bị mất số mũ (ghi 10²). Đáp án "Đúng" chỉ đúng khi số mũ là 9.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'needs_review',
    type: 'true_false'
  },
  {
    id: 'DTTV-024',
    number: 24,
    question: 'DNA thỏa mãn các yêu cầu với vật chất di truyền do:',
    options: [
      { label: 'A', text: 'Chứa và truyền đạt thông tin di truyền.' },
      { label: 'B', text: 'Có khả năng tự sao chép chính xác.' },
      { label: 'C', text: 'Có khả năng biến dị và di truyền những biến dị đó cho thế hệ sau.' },
      { label: 'D', text: 'Có khả năng sửa sai.' },
      { label: 'E', text: 'Cả 4 điều kiện trên.' },
      { label: 'F', text: 'Chọn các ý trên là đúng:......' }
    ],
    correctAnswer: 'E',
    explanation: 'DNA đáp ứng đủ cả 4 yêu cầu: chứa thông tin, tự sao chép chính xác, có biến dị di truyền được và có cơ chế sửa sai.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-025',
    number: 25,
    question: 'Amino acid là đơn vị cấu trúc của:',
    options: [
      { label: 'A', text: 'Phân tử RNA.' },
      { label: 'B', text: 'Mạch polypeptide.' },
      { label: 'C', text: 'Phân tử DNA.' },
      { label: 'D', text: 'Tất cả đều đúng.' }
    ],
    correctAnswer: 'B',
    explanation: 'Amino acid là đơn phân của chuỗi polypeptide (protein). Đơn phân của DNA và RNA là nucleotide.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-027',
    number: 27,
    question: 'tRNA là sản phẩm được sao chép từ:',
    options: [
      { label: 'A', text: 'DNA.' },
      { label: 'B', text: 'mRNA.' },
      { label: 'C', text: 'Từ chính bào thân tRNA.' },
      { label: 'D', text: 'Không câu nào đúng.' }
    ],
    correctAnswer: 'A',
    explanation: 'Mọi loại RNA (mRNA, tRNA, rRNA) đều được phiên mã từ DNA.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-028',
    number: 28,
    question: 'rRNA là thành phần cấu trúc nên:',
    options: [
      { label: 'A', text: 'ty thể.' },
      { label: 'B', text: 'tRNA.' },
      { label: 'C', text: 'Ribosome.' },
      { label: 'D', text: 'mRNA.' }
    ],
    correctAnswer: 'C',
    explanation: 'Ribosome được cấu tạo từ rRNA kết hợp với protein.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-029',
    number: 29,
    question: 'Tính đa hiệu của gene:',
    options: [
      { label: 'A', text: 'Nhiều gene cùng tương tác với nhau trong việc hình thành một tính trạng.' },
      { label: 'B', text: 'Một gene tham gia vào việc hình thành nhiều tính trạng.' },
      { label: 'C', text: 'Đây là hoạt động của dãy đa allele.' },
      { label: 'D', text: 'Tất cả đều đúng.' }
    ],
    correctAnswer: 'B',
    explanation: 'Tính đa hiệu (pleiotropy) là một gen ảnh hưởng đến nhiều tính trạng. Phương án A là tương tác gen.',
    topic: 'Quy luật di truyền & Tương tác gen',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-030',
    number: 30,
    question: 'Số lượng NST:',
    options: [
      { label: 'A', text: 'Được đặc trưng cho từng loài.' },
      { label: 'B', text: 'Không có tính đặc trưng cho một loài.' },
      { label: 'C', text: 'Các cơ thể lưỡng bội trong thế giới sinh vật đều có số lượng NST giống nhau.' }
    ],
    correctAnswer: 'A',
    explanation: 'Số lượng, hình dạng và cấu trúc NST đặc trưng cho từng loài (ví dụ lúa 2n = 24, người 2n = 46).',
    topic: 'Phân bào & Nhiễm sắc thể',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-031',
    number: 31,
    question: 'Sự đa dạng di truyền là:',
    options: [
      { label: 'A', text: 'Kết quả của sinh sản vô phối.' },
      { label: 'B', text: 'Kết quả của sinh sản hữu tính.' },
      { label: 'C', text: 'Kết quả của sinh sản vô tính.' },
      { label: 'D', text: 'Kết quả của trinh sản.' }
    ],
    correctAnswer: 'B',
    explanation: 'Giảm phân và thụ tinh tạo nhiều tổ hợp gen mới nên sinh sản hữu tính tạo đa dạng di truyền. Sinh sản vô tính và trinh sản cho con giống mẹ.',
    topic: 'Phân bào & Nhiễm sắc thể',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-032',
    number: 32,
    question: 'Biến dị không di truyền là:',
    options: [
      { label: 'A', text: 'Những biến dị do kiểu gene bị thay đổi.' },
      { label: 'B', text: 'Tại những biến dị này không có biến đổi về kiểu gene.' },
      { label: 'C', text: 'Chỉ có sự thay đổi kiểu hình.' },
      { label: 'D', text: 'Tất cả đều đúng.' },
      { label: 'E', text: 'Anh/chị chọn các ý sau là đúng:.BC....' }
    ],
    correctAnswer: 'E',
    explanation: 'Biến dị không di truyền (thường biến) không đổi kiểu gen, chỉ đổi kiểu hình (B và C đúng). A sai.',
    topic: 'Biến dị & Đột biến',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-033',
    number: 33,
    question: 'Thường biến là biến dị:',
    options: [
      { label: 'A', text: 'Do môi trường không có sự biến đổi về kiểu gene.' },
      { label: 'B', text: 'Không di truyền cho thế hệ sau.' },
      { label: 'C', text: 'Có thể di truyền cho thế hệ sau.' },
      { label: 'D', text: 'Anh/chị chọn các ý:...AB' }
    ],
    correctAnswer: 'D',
    explanation: 'Thường biến do môi trường gây ra, không làm đổi kiểu gen nên không di truyền (A và B đúng).',
    topic: 'Biến dị & Đột biến',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-034',
    number: 34,
    question: 'DNA polymerase chỉ có thể nối nucleotide vào đầu......của mạch bổ sung với mạch khuôn.',
    options: [
      { label: 'A', text: '5’P.' },
      { label: 'B', text: '3’OH.' },
      { label: 'C', text: '5’G.' },
      { label: 'D', text: 'Tất cả đều đúng.' }
    ],
    correctAnswer: 'B',
    explanation: 'DNA polymerase chỉ nối nucleotide vào đầu 3\'OH tự do nên mạch mới luôn kéo dài theo chiều 5\'→3\'.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-035',
    number: 35,
    question: 'Lai phân tích:',
    options: [
      { label: 'A', text: 'Được dùng để chuyển gene mong muốn tạo con lai.' },
      { label: 'B', text: 'Dùng để kiểm tra kiểu gene của cá thể sinh vật khi lai cá thể này với cá thể mang kiểu gene đồng hợp tử lặn.' },
      { label: 'C', text: 'Được sử dụng để kiểm tra kiểu gene của các cá thể sinh vật.' },
      { label: 'D', text: 'Tất cả đều đúng.' }
    ],
    correctAnswer: 'B',
    explanation: 'Lai phân tích là lai cá thể cần kiểm tra kiểu gen với cá thể đồng hợp tử lặn. B nêu đầy đủ cách làm, còn C chỉ nói mục đích chung và A sai.',
    topic: 'Quy luật di truyền & Tương tác gen',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-036',
    number: 36,
    question: 'Đột biến gene:',
    options: [
      { label: 'A', text: 'Là đột biến rất nhỏ liên quan đến một hay một vài cặp nucleotide do làm thay đổi, thêm hoặc mất base.' },
      { label: 'B', text: 'Là đột biến làm thay đổi toàn bộ gene nằm trong nhân tế bào.' },
      { label: 'C', text: 'Chỉ xảy ra ở sinh vật Prokaryotes.' },
      { label: 'D', text: 'Tất cả đều đúng.' }
    ],
    correctAnswer: 'A',
    explanation: 'Đột biến gen chỉ liên quan đến một hay vài cặp nucleotide (thay thế, thêm, mất) và xảy ra ở mọi sinh vật.',
    topic: 'Biến dị & Đột biến',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-037',
    number: 37,
    question: 'Di truyền tế bào chất không tuân theo quy luật di truyền Mendel do:',
    options: [
      { label: 'A', text: 'Các gene liên quan đến di truyền tế bào chất nằm trong nhân tế bào.' },
      { label: 'B', text: 'Các gene liên quan đến di truyền tế bào chất nằm trong ty thể, lạp thể tại tế bào chất và chúng không được phân chia đều về các tế bào con trong quá trình phân bào.' },
      { label: 'C', text: 'Cả A&B đều đúng' },
      { label: 'D', text: 'Cả A&B đều sai.' }
    ],
    correctAnswer: 'B',
    explanation: 'Gen tế bào chất nằm ở ty thể, lạp thể và không phân chia đều cho tế bào con. Gen nằm trên NST trong nhân mới theo quy luật Mendel.',
    topic: 'Di truyền tế bào chất & Tính trạng số lượng',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-038',
    number: 38,
    question: 'Trình tự của các nucleotide trên phân tử DNA xác định:',
    options: [
      { label: 'A', text: 'Trình tự của các acid amin trên cấu trúc bậc một của phân tử protein.' },
      { label: 'B', text: 'Trình tự các nucleotide trên phân tử mRNA ở quá trình phiên mã.' },
      { label: 'C', text: 'Cả A&B đều đúng.' },
      { label: 'D', text: 'Cả A&B đều sai.' }
    ],
    correctAnswer: 'C',
    explanation: 'DNA quy định trình tự nucleotide của mRNA (phiên mã), mRNA quy định trình tự amino acid (dịch mã). Vì vậy DNA xác định cả hai.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-039',
    number: 39,
    question: 'Biến dị di truyền được:',
    options: [
      { label: 'A', text: 'Là những biến dị do sự biến đổi về kiểu gene.' },
      { label: 'B', text: 'Biến dị có tính bền vững.' },
      { label: 'C', text: 'Có thể di truyền được cho thế hệ sau.' },
      { label: 'D', text: 'Anh/chị chọn các ý:..ABC..' }
    ],
    correctAnswer: 'D',
    explanation: 'Biến dị di truyền do biến đổi kiểu gen, bền vững và có thể truyền cho đời sau, nên A, B, C đều đúng.',
    topic: 'Biến dị & Đột biến',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-040',
    number: 40,
    question: 'Enzyme giới hạn có khả năng:',
    options: [
      { label: 'A', text: 'Cắt DNA tại những điểm có trình tự nucleotide đặc biệt đặc trưng cho mỗi loại enzyme cụ thể.' },
      { label: 'B', text: 'Là enzyme sử dụng trong quá trình sao chép DNA.' },
      { label: 'C', text: 'Là enzyme sử dụng trong quá trình sao chép mRNA từ DNA.' },
      { label: 'D', text: 'Là enzyme sử dụng trong kỹ thuật PCR.' }
    ],
    correctAnswer: 'A',
    explanation: 'Enzyme giới hạn (restriction enzyme) nhận biết và cắt DNA tại trình tự đặc hiệu. Sao chép DNA và phiên mã dùng polymerase, PCR dùng Taq polymerase.',
    topic: 'Kỹ thuật di truyền',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-041',
    number: 41,
    question: 'Trình tự nào trên mạch khuôn DNA bổ sung với acid amin đầu tiên của protein.',
    options: [
      { label: 'A', text: 'AUG.' },
      { label: 'B', text: 'ACG.' },
      { label: 'C', text: 'ATG.' },
      { label: 'D', text: 'ATC.' }
    ],
    correctAnswer: 'C',
    explanation: 'Amino acid đầu tiên là methionine, mã mở đầu AUG trên mRNA. Dạng DNA tương ứng là ATG. Trong các phương án chỉ có ATG liên quan đến codon mở đầu và dùng base T của DNA (A có chứa U nên loại).',
    note: 'Đề dùng chữ "mạch khuôn" chưa chuẩn. Mạch khuôn bổ sung với AUG phải là TAC (không có trong phương án). ATG là trình tự trên mạch mã hóa. Chọn C là đáp án gần đúng nhất.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'needs_review',
    type: 'single'
  },
  {
    id: 'DTTV-042',
    number: 42,
    question: 'DNA sao chép theo mạch khuôn từ 3’ đến 5’ là:',
    options: [
      { label: 'A', text: 'Liên tục.' },
      { label: 'B', text: 'Không liên tục.' },
      { label: 'C', text: 'Cả A&B đều đúng.' },
      { label: 'D', text: 'Không xảy ra.' }
    ],
    correctAnswer: 'A',
    explanation: 'Mạch khuôn 3\'→5\' cho phép mạch mới tổng hợp 5\'→3\' liên tục cùng chiều mở chạc ba (mạch dẫn đầu). Mạch khuôn 5\'→3\' tạo mạch gián đoạn (đoạn Okazaki).',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-043',
    number: 43,
    question: 'Cấu trúc chuỗi xoắn kép của phân tử DNA là parallel với nhau:',
    options: [
      { label: 'A', text: 'Đúng.' },
      { label: 'B', text: 'Sai.' }
    ],
    correctAnswer: 'B',
    explanation: 'Hai mạch của DNA là đối song song (anti-parallel), không phải song song (parallel).',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'true_false'
  },
  {
    id: 'DTTV-044',
    number: 44,
    question: 'Gene được xác định là đơn vị di truyền tên gọi “gene” được đặt bởi Win.. Johansen vào năm:',
    options: [
      { label: 'A', text: '1900.' },
      { label: 'B', text: '1906.' },
      { label: 'C', text: '1908.' },
      { label: 'D', text: '1909.' }
    ],
    correctAnswer: 'D',
    explanation: 'Năm 1909, Johannsen đưa ra thuật ngữ "gene" (giáo trình ghi Johansen).',
    topic: 'Quy luật di truyền & Tương tác gen',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-045',
    number: 45,
    question: 'Trong sao chép DNA, enzyme helicase và primase liên kết với nhau tạo ra phức hợp ..... để tổng hợp ra RNA primer.',
    options: [
      { label: 'A', text: 'Nucleosome.' },
      { label: 'B', text: 'Slenoid.' },
      { label: 'C', text: 'Primosome.' },
      { label: 'D', text: 'Polysome.' }
    ],
    correctAnswer: 'C',
    explanation: 'Helicase kết hợp với primase tạo primosome, tổng hợp đoạn mồi RNA. Nucleosome là đơn vị cấu trúc của chromatin, polysome là nhiều ribosome trên một mRNA.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-046',
    number: 46,
    question: 'Các nhân tố nào sau đây tham gia vào quá trình sinh tổng hợp protein:',
    options: [
      { label: 'A', text: 'các protein đặc hiệu cần thiết, các enzyme' },
      { label: 'B', text: 'các tRNA và acid amin đã được hoạt hóa' },
      { label: 'C', text: 'mRNA, ribosome' },
      { label: 'D', text: 'tất cả các yếu tố trên' },
      { label: 'E', text: 'chỉ câu a và b đúng' }
    ],
    correctAnswer: 'D',
    explanation: 'Sinh tổng hợp protein cần mRNA (khuôn), ribosome, tRNA cùng amino acid đã hoạt hóa, và các enzyme, protein đặc hiệu. Vậy cả a, b, c đều đúng.',
    note: 'ĐÃ SỬA: đáp án trong đề gốc là E, đã sửa thành D (trùng với câu 60, đáp án D).',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-047',
    number: 47,
    question: 'RFLP là viết tắt của cụm từ nào?',
    options: [
      { label: 'A', text: 'Restriction Fragment Length Polymorphism' },
      { label: 'B', text: 'Random Fragment Length Polymorphism' },
      { label: 'C', text: 'Restriction Factor Length Protein' },
      { label: 'D', text: 'RNA Fragment Length Polymorphism' }
    ],
    correctAnswer: 'A',
    explanation: 'RFLP = Restriction Fragment Length Polymorphism (đa hình chiều dài đoạn cắt giới hạn).',
    topic: 'Kỹ thuật di truyền',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-048',
    number: 48,
    question: 'Biến dị tổ hợp và đột biến được gọi chung là:',
    options: [
      { label: 'A', text: 'Biến dị không di truyền' },
      { label: 'B', text: 'Biến dị di truyền' },
      { label: 'C', text: 'Thường biến' },
      { label: 'D', text: 'Biến dị môi trường' }
    ],
    correctAnswer: 'B',
    explanation: 'Biến dị tổ hợp và đột biến đều làm đổi kiểu gen nên gọi chung là biến dị di truyền.',
    topic: 'Biến dị & Đột biến',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-049',
    number: 49,
    question: 'Sự tiếp hợp và trao đổi chéo giữa các NST tương đồng xảy ra ở:',
    options: [
      { label: 'A', text: 'Kỳ đầu I' },
      { label: 'B', text: 'Kỳ giữa I' },
      { label: 'C', text: 'Kỳ sau I' },
      { label: 'D', text: 'Kỳ cuối I' }
    ],
    correctAnswer: 'A',
    explanation: 'Tiếp hợp và trao đổi chéo xảy ra ở kỳ đầu của giảm phân I.',
    topic: 'Phân bào & Nhiễm sắc thể',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-050',
    number: 50,
    question: 'Theo mô hình Jacob và Monod, Lac operon gồm các thành phần chính nào?',
    options: [
      { label: 'A', text: 'Gen điều hòa, vùng vận hành và các gen cấu trúc' },
      { label: 'B', text: 'Gen A, B, C và gen D' },
      { label: 'C', text: 'Gen điều hòa và gen ức chế phân bào' },
      { label: 'D', text: 'Vùng khởi động và gen phân giải protein' }
    ],
    correctAnswer: 'A',
    explanation: 'Mô hình Jacob và Monod gồm gen điều hòa, vùng vận hành và các gen cấu trúc. Các phương án khác không có thật.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-051',
    number: 51,
    question: 'Một vòng xoắn của DNA dạng Z có bao nhiêu cặp nucleotide?',
    options: [
      { label: 'A', text: '10' },
      { label: 'B', text: '11' },
      { label: 'C', text: '12' },
      { label: 'D', text: '13' }
    ],
    correctAnswer: 'C',
    explanation: 'DNA dạng Z (xoắn trái) có 12 cặp nucleotide mỗi vòng. Dạng B có 10 và dạng A có 11.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-052',
    number: 52,
    question: 'Quá trình phiên mã ở sinh vật nhân thực thường có hiện tượng:',
    options: [
      { label: 'A', text: 'Nhân đôi DNA' },
      { label: 'B', text: 'Cắt bỏ intron và nối exon' },
      { label: 'C', text: 'Dịch mã ngay trong nhân' },
      { label: 'D', text: 'Loại bỏ toàn bộ exon' }
    ],
    correctAnswer: 'B',
    explanation: 'Ở sinh vật nhân thực, RNA sơ khai được xử lý: cắt intron và nối các exon thành mRNA trưởng thành.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-053',
    number: 53,
    question: 'Locus là:',
    options: [
      { label: 'A', text: 'Vị trí của gen trên nhiễm sắc thể' },
      { label: 'B', text: 'Tập hợp các nhiễm sắc thể' },
      { label: 'C', text: 'Số lượng gen trong tế bào' },
      { label: 'D', text: 'Một loại RNA' }
    ],
    correctAnswer: 'A',
    explanation: 'Locus là vị trí xác định của một gen trên NST.',
    topic: 'Quy luật di truyền & Tương tác gen',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-054',
    number: 54,
    question: 'Kiểu gen (genotype) là:',
    options: [
      { label: 'A', text: 'Tập hợp toàn bộ các gen của cơ thể' },
      { label: 'B', text: 'Kiểu hình của sinh vật' },
      { label: 'C', text: 'Các đặc điểm hình thái bên ngoài' },
      { label: 'D', text: 'Tập hợp các yếu tố môi trường' }
    ],
    correctAnswer: 'A',
    explanation: 'Kiểu gen là tập hợp toàn bộ gen (allele) của cơ thể.',
    topic: 'Quy luật di truyền & Tương tác gen',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-055',
    number: 55,
    question: '1 Å (Angstrom) tương ứng với:',
    options: [
      { label: 'A', text: '10 nm' },
      { label: 'B', text: '0,1 nm' },
      { label: 'C', text: '1 nm' },
      { label: 'D', text: '100 nm' }
    ],
    correctAnswer: 'B',
    explanation: '1 Å = 10⁻¹⁰ m = 0,1 nm.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'calculation'
  },
  {
    id: 'DTTV-056',
    number: 56,
    question: 'Số lượng nhiễm sắc thể là đặc trưng cho:',
    options: [
      { label: 'A', text: 'Từng cá thể' },
      { label: 'B', text: 'Từng loài' },
      { label: 'C', text: 'Từng cơ quan' },
      { label: 'D', text: 'Từng tế bào trong cơ thể' }
    ],
    correctAnswer: 'B',
    explanation: 'Bộ NST đặc trưng cho từng loài.',
    topic: 'Phân bào & Nhiễm sắc thể',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-057',
    number: 57,
    question: 'Trong giảm phân, sự tiếp hợp và trao đổi chéo NST có ý nghĩa:',
    options: [
      { label: 'A', text: 'Làm tăng số lượng NST' },
      { label: 'B', text: 'Tạo biến dị tổ hợp' },
      { label: 'C', text: 'Làm mất toàn bộ gen' },
      { label: 'D', text: 'Duy trì nguyên vẹn kiểu gen' }
    ],
    correctAnswer: 'B',
    explanation: 'Trao đổi chéo hoán đổi đoạn giữa các NST tương đồng, tạo tổ hợp gen mới (biến dị tổ hợp).',
    topic: 'Phân bào & Nhiễm sắc thể',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-058',
    number: 58,
    question: 'Đơn phân cấu tạo nên DNA là:',
    options: [
      { label: 'A', text: 'Amino acid' },
      { label: 'B', text: 'Nucleotide' },
      { label: 'C', text: 'Glucose' },
      { label: 'D', text: 'Acid béo' }
    ],
    correctAnswer: 'B',
    explanation: 'DNA là polymer của các nucleotide.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-059',
    number: 59,
    question: 'Thông tin di truyền được biểu hiện thành tính trạng chủ yếu thông qua:',
    options: [
      { label: 'A', text: 'Nhân đôi và phân bào' },
      { label: 'B', text: 'Phiên mã và dịch mã' },
      { label: 'C', text: 'Tiếp hợp và trao đổi chéo' },
      { label: 'D', text: 'Nguyên phân và giảm phân' }
    ],
    correctAnswer: 'B',
    explanation: 'Gen biểu hiện qua phiên mã (DNA→RNA) rồi dịch mã (RNA→protein), protein quy định tính trạng.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-060',
    number: 60,
    question: 'Các yếu tố tham gia vào quá trình sinh tổng hợp protein gồm:',
    options: [
      { label: 'A', text: 'Các enzyme và protein đặc hiệu' },
      { label: 'B', text: 'tRNA và amino acid hoạt hóa' },
      { label: 'C', text: 'mRNA và ribosome' },
      { label: 'D', text: 'Tất cả các yếu tố trên' }
    ],
    correctAnswer: 'D',
    explanation: 'Cả ba nhóm yếu tố đều cần cho sinh tổng hợp protein.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-061',
    number: 61,
    question: 'Kết quả của nguyên phân là:',
    options: [
      { label: 'A', text: 'Hai tế bào con có bộ NST giống tế bào mẹ' },
      { label: 'B', text: 'Bốn tế bào con đơn bội' },
      { label: 'C', text: 'Hai tế bào con có bộ NST giảm một nửa' },
      { label: 'D', text: 'Bốn tế bào con giống nhau về kiểu hình nhưng khác kiểu gen' }
    ],
    correctAnswer: 'A',
    explanation: 'Nguyên phân tạo 2 tế bào con có bộ NST và kiểu gen giống tế bào mẹ.',
    topic: 'Phân bào & Nhiễm sắc thể',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-062',
    number: 62,
    question: 'Anticodon có nhiệm vụ nhận biết codon đặc hiệu trên:',
    options: [
      { label: 'A', text: 'DNA' },
      { label: 'B', text: 'mRNA' },
      { label: 'C', text: 'rRNA' },
      { label: 'D', text: 'Protein' }
    ],
    correctAnswer: 'B',
    explanation: 'Anticodon của tRNA bắt cặp bổ sung với codon trên mRNA trong dịch mã.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-063',
    number: 63,
    question: 'DNA trong điều kiện thích hợp có thể xảy ra:',
    options: [
      { label: 'A', text: 'Biến tính' },
      { label: 'B', text: 'Hồi tính' },
      { label: 'C', text: 'Cả biến tính và hồi tính' },
      { label: 'D', text: 'Không có hiện tượng nào' }
    ],
    correctAnswer: 'C',
    explanation: 'DNA có thể tách mạch khi nóng (biến tính) và bắt cặp lại khi nguội (hồi tính).',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-064',
    number: 64,
    question: 'Trong quá trình nhân đôi DNA:',
    options: [
      { label: 'A', text: 'Chỉ một mạch làm khuôn' },
      { label: 'B', text: 'Cả hai mạch đều làm khuôn' },
      { label: 'C', text: 'Hai mạch đều tổng hợp liên tục' },
      { label: 'D', text: 'Không cần enzyme' }
    ],
    correctAnswer: 'B',
    explanation: 'Nhân đôi DNA theo nguyên tắc bán bảo tồn, cả hai mạch đều làm khuôn. Một mạch tổng hợp liên tục, một mạch gián đoạn, và cần nhiều enzyme.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-065',
    number: 65,
    question: 'Gen được hiểu là:',
    options: [
      { label: 'A', text: 'Một đoạn DNA mang thông tin di truyền mã hóa cho sản phẩm chức năng là polypeptide hoặc RNA' },
      { label: 'B', text: 'Một đoạn protein quy định tính trạng' },
      { label: 'C', text: 'Toàn bộ DNA trong tế bào' },
      { label: 'D', text: 'Một nhiễm sắc thể hoàn chỉnh' }
    ],
    correctAnswer: 'A',
    explanation: 'Gen là đoạn DNA mã hóa cho một polypeptide hoặc một RNA chức năng.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-066',
    number: 66,
    question: 'DNA polymerase chỉ nối nucleotide mới vào đầu nào của mạch đang tổng hợp?',
    options: [
      { label: 'A', text: '5’ phosphate' },
      { label: 'B', text: '3’ OH' },
      { label: 'C', text: '5’ OH' },
      { label: 'D', text: '3’ phosphate' }
    ],
    correctAnswer: 'B',
    explanation: 'Nucleotide mới chỉ được gắn vào nhóm 3\'OH tự do của mạch đang kéo dài.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-067',
    number: 67,
    question: 'Ở vi khuẩn E. coli, enzyme DNA polymerase có hoạt tính exonuclease là:',
    options: [
      { label: 'A', text: 'DNA polymerase III' },
      { label: 'B', text: 'DNA polymerase I' },
      { label: 'C', text: 'Chỉ DNA polymerase II' },
      { label: 'D', text: 'Không enzyme nào' }
    ],
    correctAnswer: 'B',
    explanation: 'Theo giáo trình, DNA polymerase I có hoạt tính exonuclease (5\'→3\' để cắt mồi RNA, ngoài ra còn 3\'→5\' để sửa sai). C sai vì không phải "chỉ" Pol II.',
    note: 'Theo sinh học hiện đại, Pol III cũng có exonuclease 3\'→5\' để hiệu đính. Câu này chọn B theo cách học của giáo trình.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-068',
    number: 68,
    question: 'Primosome có chức năng chính là:',
    options: [
      { label: 'A', text: 'Tổng hợp đoạn mồi RNA' },
      { label: 'B', text: 'Nối các đoạn Okazaki' },
      { label: 'C', text: 'Tháo xoắn DNA' },
      { label: 'D', text: 'Cắt bỏ intron' }
    ],
    correctAnswer: 'A',
    explanation: 'Primosome (helicase + primase) tổng hợp đoạn mồi RNA. Nối đoạn Okazaki là việc của ligase, cắt intron thuộc quá trình xử lý RNA.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-069',
    number: 69,
    question: 'Đoạn DNA quấn quanh lõi histone trong nucleosome có chiều dài khoảng:',
    options: [
      { label: 'A', text: '46 bp' },
      { label: 'B', text: '100 bp' },
      { label: 'C', text: '146 bp' },
      { label: 'D', text: '200 bp' }
    ],
    correctAnswer: 'C',
    explanation: 'Mỗi nucleosome có khoảng 146 bp DNA quấn quanh lõi 8 phân tử histone.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-070',
    number: 70,
    question: 'Anticodon gồm 3 nucleotide nằm trên:',
    options: [
      { label: 'A', text: 'mRNA' },
      { label: 'B', text: 'tRNA' },
      { label: 'C', text: 'rRNA' },
      { label: 'D', text: 'DNA' }
    ],
    correctAnswer: 'B',
    explanation: 'Anticodon nằm trên tRNA.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-071',
    number: 71,
    question: 'mRNA có đặc điểm nào sau đây?',
    options: [
      { label: 'A', text: 'Được phiên mã từ DNA' },
      { label: 'B', text: 'Mang thông tin di truyền' },
      { label: 'C', text: 'Có các codon' },
      { label: 'D', text: 'Cả A, B và C' }
    ],
    correctAnswer: 'D',
    explanation: 'mRNA được phiên mã từ DNA, mang thông tin di truyền và gồm các codon.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-072',
    number: 72,
    question: 'Vật chất di truyền chủ yếu của sinh vật nhân sơ nằm ở:',
    options: [
      { label: 'A', text: 'Nhân tế bào' },
      { label: 'B', text: 'Vùng nhân trong tế bào chất' },
      { label: 'C', text: 'Ti thể' },
      { label: 'D', text: 'Lưới nội chất' }
    ],
    correctAnswer: 'B',
    explanation: 'Sinh vật nhân sơ không có màng nhân, DNA nằm ở vùng nhân trong tế bào chất.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-073',
    number: 73,
    question: 'Sự đa dạng di truyền ở sinh vật sinh sản hữu tính được tạo ra chủ yếu nhờ:',
    options: [
      { label: 'A', text: 'Nguyên phân' },
      { label: 'B', text: 'Giảm phân và thụ tinh' },
      { label: 'C', text: 'Sinh trưởng' },
      { label: 'D', text: 'Phân hóa tế bào' }
    ],
    correctAnswer: 'B',
    explanation: 'Giảm phân (trao đổi chéo, phân li độc lập) và thụ tinh (tổ hợp ngẫu nhiên) tạo đa dạng di truyền.',
    topic: 'Phân bào & Nhiễm sắc thể',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-074',
    number: 74,
    question: 'Sự nhân đôi vật chất di truyền ở tế bào nhân thực xảy ra vào:',
    options: [
      { label: 'A', text: 'Pha G1' },
      { label: 'B', text: 'Pha S của kỳ trung gian' },
      { label: 'C', text: 'Pha G2' },
      { label: 'D', text: 'Kỳ cuối' }
    ],
    correctAnswer: 'B',
    explanation: 'DNA nhân đôi ở pha S của kỳ trung gian.',
    topic: 'Phân bào & Nhiễm sắc thể',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-075',
    number: 75,
    question: 'Cặp lưỡng trị (cặp NST tương đồng tiếp hợp) xuất hiện trong:',
    options: [
      { label: 'A', text: 'Nguyên phân' },
      { label: 'B', text: 'Giảm phân I' },
      { label: 'C', text: 'Giảm phân II' },
      { label: 'D', text: 'Phân đôi tế bào chất' }
    ],
    correctAnswer: 'B',
    explanation: 'Các NST tương đồng chỉ tiếp hợp thành cặp lưỡng trị ở kỳ đầu của giảm phân I.',
    topic: 'Phân bào & Nhiễm sắc thể',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-076',
    number: 76,
    question: 'Ở cây lúa có 2n = 24, số NST trong tế bào ở kỳ đầu I của giảm phân là:',
    options: [
      { label: 'A', text: '12' },
      { label: 'B', text: '24' },
      { label: 'C', text: '48' },
      { label: 'D', text: '6' }
    ],
    correctAnswer: 'B',
    explanation: 'Ở kỳ đầu I số NST vẫn là 2n = 24 (NST kép, chưa phân chia).',
    topic: 'Phân bào & Nhiễm sắc thể',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'calculation'
  },
  {
    id: 'DTTV-077',
    number: 77,
    question: 'Tế bào thực vật có tính toàn năng nghĩa là:',
    options: [
      { label: 'A', text: 'Có thể phát triển thành một cơ thể hoàn chỉnh trong điều kiện thích hợp' },
      { label: 'B', text: 'Chỉ có thể tạo ra rễ' },
      { label: 'C', text: 'Không thể phân chia' },
      { label: 'D', text: 'Chỉ có thể tạo ra lá' }
    ],
    correctAnswer: 'A',
    explanation: 'Tính toàn năng là khả năng một tế bào phát triển thành cơ thể hoàn chỉnh khi được nuôi cấy phù hợp.',
    topic: 'Phân bào & Nhiễm sắc thể',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-078',
    number: 78,
    question: 'tRNA có nhiệm vụ vận chuyển:',
    options: [
      { label: 'A', text: 'Đường' },
      { label: 'B', text: 'Amino acid' },
      { label: 'C', text: 'Nucleotide' },
      { label: 'D', text: 'DNA polymerase' }
    ],
    correctAnswer: 'B',
    explanation: 'tRNA vận chuyển amino acid đến ribosome.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-079',
    number: 79,
    question: 'Sản phẩm của quá trình dịch mã là protein, protein có thể là:',
    options: [
      { label: 'A', text: 'Hormone' },
      { label: 'B', text: 'Enzyme' },
      { label: 'C', text: 'Protein cấu trúc, vận chuyển, bảo vệ' },
      { label: 'D', text: 'Tất cả các đáp án trên' }
    ],
    correctAnswer: 'D',
    explanation: 'Protein có thể là hormone, enzyme, protein cấu trúc, vận chuyển hoặc bảo vệ.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-080',
    number: 80,
    question: 'Amino acid là đơn vị cấu trúc cơ bản của:',
    options: [
      { label: 'A', text: 'DNA' },
      { label: 'B', text: 'RNA' },
      { label: 'C', text: 'Protein' },
      { label: 'D', text: 'Lipid' }
    ],
    correctAnswer: 'C',
    explanation: 'Amino acid là đơn phân của protein.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-081',
    number: 81,
    question: 'Các codon trên mRNA có chức năng:',
    options: [
      { label: 'A', text: 'Mã hóa amino acid hoặc tín hiệu kết thúc dịch mã' },
      { label: 'B', text: 'Tạo liên kết phosphodiester' },
      { label: 'C', text: 'Nhân đôi DNA' },
      { label: 'D', text: 'Vận chuyển amino acid' }
    ],
    correctAnswer: 'A',
    explanation: 'Codon mã hóa amino acid hoặc là tín hiệu kết thúc dịch mã (UAA, UAG, UGA).',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-082',
    number: 82,
    question: 'Trình tự nucleotide trên DNA có vai trò xác định:',
    options: [
      { label: 'A', text: 'Trình tự nucleotide trên mRNA' },
      { label: 'B', text: 'Trình tự amino acid trong protein' },
      { label: 'C', text: 'Thông tin di truyền' },
      { label: 'D', text: 'Tất cả các đáp án trên' }
    ],
    correctAnswer: 'D',
    explanation: 'Trình tự DNA là thông tin di truyền, quy định trình tự mRNA và qua đó là trình tự amino acid.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-083',
    number: 83,
    question: 'Trong tế bào, mRNA, tRNA và rRNA có đặc điểm chung là:',
    options: [
      { label: 'A', text: 'Đều được phiên mã từ DNA' },
      { label: 'B', text: 'Đều có anticodon' },
      { label: 'C', text: 'Đều mang codon' },
      { label: 'D', text: 'Đều trực tiếp mã hóa protein' }
    ],
    correctAnswer: 'A',
    explanation: 'Cả ba loại đều được phiên mã từ DNA. Chỉ tRNA có anticodon, chỉ mRNA có codon và trực tiếp mã hóa protein.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-084',
    number: 84,
    question: 'Ở chuột nhà có 2n = 40, tại kỳ đầu I của giảm phân có bao nhiêu NST?',
    options: [
      { label: 'A', text: '20' },
      { label: 'B', text: '40' },
      { label: 'C', text: '80' },
      { label: 'D', text: '10' }
    ],
    correctAnswer: 'B',
    explanation: 'Ở kỳ đầu I số NST là 2n = 40 (mỗi NST gồm 2 chromatid, tức 80 chromatid).',
    topic: 'Phân bào & Nhiễm sắc thể',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'calculation'
  },
  {
    id: 'DTTV-085',
    number: 85,
    question: 'Một gen có tổng cộng 2.000 nucleotide (cả hai mạch). Gen được phiên mã 3 lần, môi trường cung cấp tổng cộng bao nhiêu nucleotide cho các phân tử mRNA?',
    options: [
      { label: 'A', text: '2.000' },
      { label: 'B', text: '3.000' },
      { label: 'C', text: '6.000' },
      { label: 'D', text: '8.000' }
    ],
    correctAnswer: 'B',
    explanation: 'Mỗi mạch có 1.000 nucleotide, và phiên mã dùng 1 mạch khuôn nên mỗi mRNA dài 1.000 nucleotide. Phiên mã 3 lần cần 3 × 1.000 = 3.000 nucleotide.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'calculation'
  },
  {
    id: 'DTTV-086',
    number: 86,
    question: 'Trong quá trình nhân đôi DNA, mạch mới được tổng hợp theo chiều:',
    options: [
      { label: 'A', text: '3’ → 5’' },
      { label: 'B', text: '5’ → 3’' },
      { label: 'C', text: 'Cả hai chiều' },
      { label: 'D', text: 'Không có chiều xác định' }
    ],
    correctAnswer: 'B',
    explanation: 'DNA polymerase chỉ nối vào 3\'OH nên mạch mới tổng hợp theo chiều 5\'→3\'.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-087',
    number: 87,
    question: 'Đặc điểm nào sau đây đúng về DNA polymerase?',
    options: [
      { label: 'A', text: 'Có khả năng tổng hợp DNA theo chiều 5’ → 3’' },
      { label: 'B', text: 'Có thể tự tổng hợp đoạn mồi RNA' },
      { label: 'C', text: 'Chỉ hoạt động trên RNA' },
      { label: 'D', text: 'Không cần mạch khuôn' }
    ],
    correctAnswer: 'A',
    explanation: 'DNA polymerase tổng hợp theo chiều 5\'→3\', cần mạch khuôn và đầu 3\'OH có sẵn. Đoạn mồi do primase tổng hợp.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-088',
    number: 88,
    question: 'Trong giảm phân I, các NST tương đồng phân ly về hai cực ở:',
    options: [
      { label: 'A', text: 'Kỳ đầu I' },
      { label: 'B', text: 'Kỳ giữa I' },
      { label: 'C', text: 'Kỳ sau I' },
      { label: 'D', text: 'Kỳ cuối I' }
    ],
    correctAnswer: 'C',
    explanation: 'Ở kỳ sau I, các NST kép trong cặp tương đồng phân ly về hai cực.',
    topic: 'Phân bào & Nhiễm sắc thể',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-089',
    number: 89,
    question: 'Trong giảm phân II, các chromatid chị em phân ly ở:',
    options: [
      { label: 'A', text: 'Kỳ đầu II' },
      { label: 'B', text: 'Kỳ giữa II' },
      { label: 'C', text: 'Kỳ sau II' },
      { label: 'D', text: 'Kỳ cuối II' }
    ],
    correctAnswer: 'C',
    explanation: 'Ở kỳ sau II, tâm động chia và các chromatid chị em tách nhau về hai cực.',
    topic: 'Phân bào & Nhiễm sắc thể',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-090',
    number: 90,
    question: 'Một phân tử DNA có cấu trúc gồm:',
    options: [
      { label: 'A', text: 'Một mạch polypeptide' },
      { label: 'B', text: 'Hai mạch polynucleotide xoắn kép' },
      { label: 'C', text: 'Một mạch amino acid' },
      { label: 'D', text: 'Ba mạch nucleotide' }
    ],
    correctAnswer: 'B',
    explanation: 'DNA gồm hai mạch polynucleotide xoắn kép.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-091',
    number: 91,
    question: 'Đường có trong cấu tạo nucleotide của DNA là:',
    options: [
      { label: 'A', text: 'Ribose' },
      { label: 'B', text: 'Deoxyribose' },
      { label: 'C', text: 'Glucose' },
      { label: 'D', text: 'Fructose' }
    ],
    correctAnswer: 'B',
    explanation: 'DNA chứa đường deoxyribose (RNA chứa ribose).',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-092',
    number: 92,
    question: 'Base nitơ nào không có trong DNA?',
    options: [
      { label: 'A', text: 'Adenine' },
      { label: 'B', text: 'Thymine' },
      { label: 'C', text: 'Uracil' },
      { label: 'D', text: 'Guanine' }
    ],
    correctAnswer: 'C',
    explanation: 'Uracil chỉ có trong RNA.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-093',
    number: 93,
    question: 'Trong RNA, base Thymine được thay thế bằng:',
    options: [
      { label: 'A', text: 'Adenine' },
      { label: 'B', text: 'Uracil' },
      { label: 'C', text: 'Cytosine' },
      { label: 'D', text: 'Guanine' }
    ],
    correctAnswer: 'B',
    explanation: 'RNA dùng Uracil thay cho Thymine.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-094',
    number: 94,
    question: 'Một codon trên mRNA gồm bao nhiêu nucleotide?',
    options: [
      { label: 'A', text: '1' },
      { label: 'B', text: '2' },
      { label: 'C', text: '3' },
      { label: 'D', text: '4' }
    ],
    correctAnswer: 'C',
    explanation: 'Codon là bộ ba nucleotide.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-095',
    number: 95,
    question: 'Bộ ba kết thúc trong dịch mã có chức năng:',
    options: [
      { label: 'A', text: 'Mã hóa amino acid' },
      { label: 'B', text: 'Báo hiệu kết thúc dịch mã' },
      { label: 'C', text: 'Khởi đầu nhân đôi DNA' },
      { label: 'D', text: 'Tạo đoạn mồi' }
    ],
    correctAnswer: 'B',
    explanation: 'Bộ ba kết thúc (UAA, UAG, UGA) không mã hóa amino acid mà báo hiệu kết thúc dịch mã.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-096',
    number: 96,
    question: 'Ở sinh vật nhân thực, quá trình phiên mã chủ yếu diễn ra ở:',
    options: [
      { label: 'A', text: 'Tế bào chất' },
      { label: 'B', text: 'Nhân tế bào' },
      { label: 'C', text: 'Màng sinh chất' },
      { label: 'D', text: 'Ribosome' }
    ],
    correctAnswer: 'B',
    explanation: 'Ở sinh vật nhân thực, DNA nằm trong nhân nên phiên mã diễn ra ở nhân.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  },
  {
    id: 'DTTV-097',
    number: 97,
    question: 'Ở sinh vật nhân sơ, quá trình phiên mã và dịch mã có thể:',
    options: [
      { label: 'A', text: 'Diễn ra đồng thời' },
      { label: 'B', text: 'Chỉ diễn ra trong nhân' },
      { label: 'C', text: 'Không bao giờ diễn ra cùng lúc' },
      { label: 'D', text: 'Chỉ diễn ra ở ti thể' }
    ],
    correctAnswer: 'A',
    explanation: 'Sinh vật nhân sơ không có màng nhân nên ribosome có thể bám vào mRNA và dịch mã ngay khi mRNA đang được phiên mã.',
    topic: 'Di truyền phân tử',
    source: 'Ngân hàng câu hỏi Di truyền thực vật',
    status: 'verified',
    type: 'single'
  }
];
