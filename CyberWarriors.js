
// // Người chơi 1: Tạo thủ công, dễ bị sai sót
// let player1 = {};
// player1.name = "Neo";
// player1.classType = "Hacker";
// // LỖI: Lập trình viên vô tình gõ nhầm level khởi điểm thành 99 thay vì 1
// player1.level = 99; 
// player1.hp = 100;

// // Người chơi 2: Tạo thủ công
// let player2 = {};
// player2.name = "Trinity";
// player2.classType = "Gunner";
// player2.level = 1;
// // LỖI NGHIÊM TRỌNG: Quên gán thuộc tính HP (Máu) và isAlive (Trạng thái sống)
// // player2.hp = ??? 

// console.log("Thông tin Player 2:", player2);
// // Nếu hệ thống combat gọi đến player2.hp, game sẽ bị crash ngay lập tức vì undefined!

class player{
    constructor(name, classType){
        this.name = name;
        this.classType = classType;
        this.hp = 100;
        this.level = 1;
        this.isAlive = true;
        this.inventory = [];
    }
}
let player1 = new player("Neo", "Hacker");
let player2 = new player("Trinity", "Gunner");
console.log("Thông tin Player 1:", player1);
console.log("Thông tin Player 2:", player2);
player1.inventory.push("Knight");
player2.inventory.push("Booth");
console.log("Vật phẩm player 1:", player1.inventory);
console.log("Vật phẩm Player 2:", player2.inventory);