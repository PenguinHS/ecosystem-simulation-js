const matrix = []
const side = 40
const grassArr = []
const grassEaterArr = []
const predatorArr = []
const destroyerArr = []
const thunderArr = []
const n = 20
const m = 20

function createCharacter(number, index) {
    let i = 0
    while (i < number) {
        const x = Math.floor(random(n))
        const y = Math.floor(random(m))
        if (matrix[y][x] === 0) {
            matrix[y][x] = index
            i++
        }
        continue
    }
}

function setup() {
    document.getElementById('addGrass').addEventListener('click', () => { 
        for (let i = 0; i < 10; i++) {
         
        const x = Math.floor(random(n)) 
        const y = Math.floor(random(m)) 

        if (matrix[y][x] == 0) { 
            grassArr.push(new Grass(x, y, 1))
     
            matrix[y][x] = 1
        } 
     }
    })
    document.getElementById('addGrassEater').addEventListener('click', () => { 
        for (let i = 0; i < 5; i++) {
         
        const x = Math.floor(random(n)) 
        const y = Math.floor(random(m)) 

        if (matrix[y][x] == 0) { 
            grassEaterArr.push(new GrassEater(x, y, 2))
     
            matrix[y][x] = 2
        } 
     }
    })
    document.getElementById('addPredator').addEventListener('click', () => { 
        for (let i = 0; i < 2; i++) {
         
        const x = Math.floor(random(n)) 
        const y = Math.floor(random(m)) 

        if (matrix[y][x] == 0) { 
            predatorArr.push(new Predator(x, y, 3))
     
            matrix[y][x] = 3
        } 
     }
    })

    for (let i = 0; i < n; i++) {
        matrix.push([])
        for (let j = 0; j < m; j++) {
            matrix[i].push(0)
        }
    }
    createCharacter(250, 1)
    createCharacter(30, 2)
    createCharacter(3, 3)
    createCharacter(1, 4)
    createCharacter(1, 5)

    frameRate(5)
    createCanvas(matrix[0].length * side, matrix.length * side)
    background('#acacac')

    for (let y = 0; y < matrix.length; ++y) {
        for (let x = 0; x < matrix[y].length; ++x) {
            if (matrix[y][x] === 1) {
                const grass = new Grass(x, y, 1)
                grassArr.push(grass)
            } else if (matrix[y][x] === 2) {
                const grassEater = new GrassEater(x, y, 2)
                grassEaterArr.push(grassEater)
            }
            else if (matrix[y][x] === 3) {
                const predator = new Predator(x, y, 3)
                predatorArr.push(predator)
            }
            else if (matrix[y][x] === 4) {
                const destroyer = new Destroyer(x, y, 4)
                destroyerArr.push(destroyer)
            }
            else if (matrix[y][x] === 5) {
                const thunder = new Thunder(x, y, 5)
                thunderArr.push(thunder)
            }
        }
    }
}

function draw() {
    for (let y = 0; y < matrix.length; y++) {
        for (let x = 0; x < matrix[y].length; x++) {
            if (matrix[y][x] === 0) {
                fill("#acacac")
            } else if (matrix[y][x] === 1) {
                fill("#008000")
            } else if (matrix[y][x] === 2) {
                fill("#8B8000")
            }
            else if (matrix[y][x] === 3) {
                fill("#8B0000")
            }
            else if (matrix[y][x] === 4) {
                fill("#000")
            }
            else if (matrix[y][x] === 5) {
                fill("#301934")
            }
            else if (matrix[y][x] === 6) {
                fill("#00008B")
            }
            else if (matrix[y][x] === 7) {
                fill("#8B4000")
            }
            rect(x * side, y * side, side, side)
        }
    }

    for (let i in grassArr) {
        grassArr[i].mul()
    }
    for (let i in grassEaterArr) {
        grassEaterArr[i].eat();
    }
    for (let i in predatorArr) {
        predatorArr[i].eat()
    }
    for (let i in destroyerArr) {
        destroyerArr[i].eat()
    }
    for (let i in thunderArr) {
        thunderArr[i].eat()
    }
}