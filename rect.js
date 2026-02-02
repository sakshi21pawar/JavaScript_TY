class Rectangle{
    constructor(length,width){
        this.length=length;
        this.width=width;
    }
    calculateArea(){
        return this.length*this.width;
    }
    
}

function calculateArea(){
    let length=Number(document.getElementById("length").value);
    let width=Number(document.getElementById("width").value);

    let rect=new Rectangle(length,width);
    let area=rect.calculateArea();

    document.getElementById("result").innerText="Area ="+area;
}