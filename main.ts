/**
 * pxt-my-i2c-scanner
 * 
 * pfr / 10.6.2026
 * V0
 */

// Init
serial.redirectToUSB()
console.log("Init")

// Buttons
// -----------------------------------------------
input.onButtonPressed(Button.A, function () {
    console.log("--------------")
    console.log("Button A:")
    serial.writeLine("")
    serial.writeLine("Scanning I2C addresses")
    for (let addr = 0; addr <= 127; addr++) {
        //serial.writeLine("scan: "+addr)
        pins.i2cWriteNumber(
            addr,
            0,
            NumberFormat.UInt8BE,
            true
        )
        if (pins.i2cReadNumber(addr, NumberFormat.UInt8BE, false) != 0) {
            serial.writeLine("")
            serial.writeValue("Device found on address", addr)
        } else {
            serial.writeString(".")
        }
    }
    serial.writeLine("")
    serial.writeLine("Finished!")
})

basic.forever(function () {
    
})