function calculateCartSummary(cart) {
    // รวมราคาทั้งหมดด้วย reduce
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    // รวมชื่อสินค้าคั่นด้วยลูกน้ำ
    const itemNames = cart.map(item => item.name).join(', ');
    return { total, itemNames };
}

// ตัวอย่างการใช้งาน
const cart = [
    { name: 'Notebook', price: 250 },
    { name: 'Pen', price: 20 },
    { name: 'Eraser', price: 10 }
];

const summary = calculateCartSummary(cart);
console.log(`รายการสินค้า: ${summary.itemNames}`);
console.log(`ราคารวม: ${summary.total} บาท`);
