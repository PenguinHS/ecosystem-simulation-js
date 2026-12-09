class Thunder {
    constructor(x, y, index) {
        this.x = x
        this.y = y
        this.index = index
        this.energy = 17
        this.directions = []
        this.directions2 = []
    }

    getNewCoordinates() {
        this.directions = [

            [this.x - 1, this.y - 1],
            [this.x, this.y - 1],
            [this.x + 1, this.y - 1],
            [this.x - 1, this.y],
            [this.x + 1, this.y],
            [this.x - 1, this.y + 1],
            [this.x, this.y + 1],
            [this.x + 1, this.y + 1],
        ]
    }

    chooseCell(character) {
        this.getNewCoordinates()
        const found = []
        for (let i in this.directions) {
            const x = this.directions[i][0]
            const y = this.directions[i][1]
            if (x >= 0 && x < matrix[0].length && y >= 0 && y < matrix.length) {
                if (matrix[y][x] === character) {
                    found.push(this.directions[i])
                }
            }
        }
        return found
    }

    chooseCell2(character1, character2) {
        this.getNewCoordinates()
        const found = []
        for (let i in this.directions) {
            const x = this.directions[i][0]
            const y = this.directions[i][1]
            if (x >= 0 && x < matrix[0].length && y >= 0 && y < matrix.length) {
                if (matrix[y][x] === character1 || matrix[y][x] === character2) {
                    found.push(this.directions[i])
                }
            }
        }
        return found
    }

    move() {
        this.energy--
        const emptyCells = this.chooseCell2(0, 1)
        const newCell = random(emptyCells)
        if (newCell) {
            const newX = newCell[0]
            const newY = newCell[1]
            matrix[this.y][this.x] = 0
            this.destroy(grassArr, newX, newY)
            matrix[newY][newX] = 5
            this.x = newX
            this.y = newY
        }
        if (this.energy <= 0) {
            this.strike()
        }
    }
    destroy(allArr, x, y) {
        for (let i in allArr) {
            if (x === allArr[i].x && y === allArr[i].y) {
                allArr.splice(i, 1)
                break
            }
        }
    }

    strike() {
        this.energy = 17
        this.getNewCoordinates()
        for (let i = 0; i < matrix[0].length; i++) {
            const x = i
            const y = this.y
            if (x >= 0 && x < matrix[0].length && y >= 0 && y < matrix.length && x != this.x) {
                matrix[y][x] = 6
            }
            this.destroy(grassArr, x, y)
            this.destroy(grassEaterArr, x, y)
            this.destroy(predatorArr, x, y)
        }
        let oldy = this.y
        for (let i = 0; i < matrix[0].length; i++) {
            setTimeout(() => {
                const x = i
                const y = oldy
                if (x >= 0 && x < matrix[0].length && y >= 0 && y < matrix.length) {
                    matrix[y][x] = 0
                }
            }, Math.random() * (800 - 300) + 300);
        }
    }

    eat() {
        const newCell = 0
        if (newCell) {
        }
        else {
            this.move()
        }
    }
}