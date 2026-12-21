export const content = {
  sender: 'Vũ',
  wishes: [
    {
      title: 'Một tối được lười',
      text: 'Chúc em tối nay có một chiếc chăn đủ ấm, một bộ phim đủ hay và một cái điện thoại im re vì chẳng ai nhờ vả gì nữa. Riêng tin nhắn chúc Giáng sinh của anh thì cho qua nha.'
    },
    {
      title: 'Điều ước bí mật',
      text: 'Trước khi đọc tiếp, em thử nghĩ đến một điều em muốn làm mà vẫn còn hơi ngại xem. Anh chúc năm tới em có đủ can đảm để thử. Hôm nào làm được, nhớ kể anh nghe đoạn bắt đầu nhé.'
    },
    {
      title: 'Một chút may mắn',
      text: 'Anh xin ông già Noel mấy chuyện nhỏ cho em rồi. Ra đường gặp toàn đèn xanh, gọi đúng món cuối cùng trước khi quán bán hết, mua một ly trà sữa thì trúng thêm một ly. Ly thứ hai nếu chưa biết cho ai thì…'
    },
    {
      title: 'Một bài hát tháng Mười Hai',
      text: 'Chúc em tình cờ nghe được một bài hát hay đến mức đi hết đường rồi vẫn muốn đi thêm một vòng. Nếu tìm được bài như thế, gửi anh nghe với. Anh cũng có một bài muốn gửi em. Đang phát đấy.'
    },
    {
      title: 'Tấm ảnh ngoài dự tính',
      text: 'Noel này, anh chúc em có một tấm ảnh thật ưng ý. Kiểu vừa quay sang cười vì ai đó kể chuyện hơi nhạt thì máy ảnh bấm đúng lúc. Nếu thiếu người kể chuyện nhạt, phần đó anh khá tự tin.'
    },
    {
      title: 'Để dành một ngày đi lạc',
      text: 'Mong năm tới em có dịp đến một nơi mà trước giờ chỉ thấy trên màn hình. Nhớ chừa trống một ngày trong lịch trình nhé. Biết đâu con đường em thích nhất lại là con đường em rẽ nhầm.'
    },
    {
      title: 'Một lời khen đến đúng lúc',
      text: 'Có những việc em làm rất tốt mà chắc em nghĩ là chuyện bình thường. Anh mong cuối năm nay sẽ có người nói cho em biết họ đã để ý và trân trọng những điều đó thế nào. Nghe xong thì cứ nhận lời khen nhé.'
    },
    {
      title: 'Chiếc ghế ở bàn ăn',
      text: 'Chúc em có một bữa tối thật đông vui bên những người thân quen. Món ngon vừa dọn ra đã hết, chuyện cũ kể lần thứ mười vẫn có người cười, còn lúc đứng dậy thì chẳng ai nhớ điện thoại mình để đâu.'
    },
    {
      title: 'Một quyền đặc biệt',
      text: 'Tặng em quyền gạch khỏi danh sách cuối năm một việc mà em thấy mình phải làm chỉ vì mọi người đều làm. Còn khoảng trống vừa có ấy, anh chúc em đủ thoải mái để viết vào đó điều em thật sự thích.'
    },
    {
      title: 'Sau khi phố tắt đèn',
      text: 'Đến tháng Một, khi người ta cất hết cây thông và dây đèn, anh mong em vẫn nhận được vài tin nhắn dễ thương vào những ngày chẳng có dịp gì cả. Chắc anh cũng nên tập nhắn mà không cần đợi đến Noel.'
    }
  ]
}

// Mỗi lượt dùng hết các thư trước khi bắt đầu lượt mới.
export function createDraw(wishes) {
  let pool = [], last
  return () => {
    if (!pool.length) pool = [...wishes]
    const options = pool.length > 1 ? pool.filter(w => w !== last) : pool
    last = options[Math.floor(Math.random() * options.length)]
    pool.splice(pool.indexOf(last), 1)
    return last
  }
}

// x, z, width, height, paper, ribbon, yaw
export const presents = [
 [-1.65,1.05,.87,.98,'wine','gold',-.38],
 [-.75,1.94,1,.59,'cream','gold',-.17],
 [.38,2,1.02,.86,'wine','gold',.09],
 [1.54,1.27,.92,.67,'pine','gold',.35],
 [-2.12,3.68,.88,.81,'pine','cream',-.23],
 [-1.15,4.78,1.02,.54,'wine','gold',.18],
 [1.36,3.96,.89,.64,'cream','wine',-.24],
 [2.4,3.25,.76,.91,'blue','gold',.17]
]
