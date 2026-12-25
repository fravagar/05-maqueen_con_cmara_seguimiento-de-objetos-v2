huskylens.initI2c()
huskylens.initMode(protocolAlgorithm.ALGORITHM_OBJECT_TRACKING)
maqueenPlusV2.controlMotorStop(maqueenPlusV2.MyEnumMotor.LeftMotor)
maqueenPlusV2.controlLED(maqueenPlusV2.MyEnumLed.AllLed, maqueenPlusV2.MyEnumSwitch.Close)
maqueenPlusV2.ledBlank(DigitalPin.P15)
let recorrido = 0
let encendido = 0
let cono_obj = 0
basic.forever(function () {
    if (input.buttonIsPressed(Button.A)) {
        encendido = 1
        maqueenPlusV2.showColor(DigitalPin.P15, maqueenPlusV2.colors(maqueenPlusV2.NeoPixelColors.Green))
        basic.showIcon(IconNames.Happy)
    }
    while (encendido == 1) {
        huskylens.request()
        if (!(huskylens.isAppear(1, HUSKYLENSResultType_t.HUSKYLENSResultBlock)) && (recorrido >= 1 && recorrido < 31)) {
            maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.LeftMotor, maqueenPlusV2.MyEnumDir.Forward, 35)
            maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.RightMotor, maqueenPlusV2.MyEnumDir.Backward, 35)
            recorrido = recorrido + 1
        } else {
            if (!(huskylens.isAppear(1, HUSKYLENSResultType_t.HUSKYLENSResultBlock)) && (recorrido >= 31 && recorrido < 62)) {
                maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.AllMotor, maqueenPlusV2.MyEnumDir.Forward, 35)
                recorrido = recorrido + 1
            } else {
                if (!(huskylens.isAppear(1, HUSKYLENSResultType_t.HUSKYLENSResultBlock)) && (recorrido >= 62 && recorrido < 93)) {
                    maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.AllMotor, maqueenPlusV2.MyEnumDir.Backward, 35)
                    recorrido = recorrido + 1
                } else {
                    if (huskylens.isAppear(1, HUSKYLENSResultType_t.HUSKYLENSResultBlock)) {
                        recorrido = 0
                        if (cono_obj <= 1) {
                            maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.AllMotor, maqueenPlusV2.MyEnumDir.Backward, 35)
                            cono_obj = 1
                        } else {
                            maqueenPlusV2.controlMotorStop(maqueenPlusV2.MyEnumMotor.AllMotor)
                            cono_obj = 3
                        }
                    } else {
                        if (cono_obj == 1) {
                            maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.AllMotor, maqueenPlusV2.MyEnumDir.Forward, 35)
                            cono_obj = 2
                        } else {
                            if (cono_obj == 3) {
                                recorrido = 1
                                cono_obj = 0
                            }
                            if (cono_obj == 0) {
                                recorrido = 1
                            }
                        }
                    }
                }
                if (recorrido >= 93) {
                    recorrido = 0
                    maqueenPlusV2.controlMotorStop(maqueenPlusV2.MyEnumMotor.AllMotor)
                }
            }
        }
        basic.pause(10)
        if (input.buttonIsPressed(Button.B)) {
            encendido = 2
        }
    }
    if (encendido == 2) {
        maqueenPlusV2.controlMotorStop(maqueenPlusV2.MyEnumMotor.AllMotor)
        recorrido = 0
        encendido = 0
    }
    if (huskylens.isAppear(1, HUSKYLENSResultType_t.HUSKYLENSResultBlock)) {
        maqueenPlusV2.showColor(DigitalPin.P15, maqueenPlusV2.colors(maqueenPlusV2.NeoPixelColors.Green))
    } else {
        maqueenPlusV2.showColor(DigitalPin.P15, maqueenPlusV2.colors(maqueenPlusV2.NeoPixelColors.Red))
    }
    basic.showIcon(IconNames.Sad)
    basic.pause(10)
})
