// For each picture: [width, height, smaller copies (name-480.webp, name-800.webp), tiny blurred stand-in].
// A picture that is not listed here still works, it is just loaded as it is.
window.IMAGE_SIZES = {
 "images/activities/brics-2026-group.webp": [
  960,
  720,
  [
   480,
   800
  ],
  "data:image/webp;base64,UklGRvoAAABXRUJQVlA4IO4AAAAwBgCdASoYABIAPrVQoEwnJKMiKAqo4BaJbACdMtVAHoGIV+gAfmAfUIh2WMqjZ4TlKf5gnwe4+bMAAP7VyjkXeyO4F78+wShaoJXL69DFX9XR3oYiniLzc2EqBs9DdQ3JjtEgQBQ1KIf20XKS+NzcbgXYuuVk3mgBG0fjLbSY5nYmcswlACw1fyvRqVy4Mh2sG+DySAkbMLj9dlz61iOHKNWZfdSgIQWAIUqx8fF0jAag4HsTJgCtv/86ObF/lkbPlIlHu/LzKYGJJucj+uq/NA0+4K12TQNPuBt9/EGraBzMOY1ipeQEwSCUmwAA"
 ],
 "images/activities/brics-2026-stage.webp": [
  960,
  720,
  [
   480,
   800
  ],
  "data:image/webp;base64,UklGRgwBAABXRUJQVlA4IAABAADQBgCdASoYABIAPrVSo00nJKMiKAgA4BaJZACxH1pEUIHyCfzeBmKAP4AdgAdgmioddHa644xqGEHR0RjHzngA/t/07JaUCy6LwpljMUqgro+T05yHetreJXXfX1XNZwBisUTmpQ8HhU1GqHztNSAYQW7jUSoCINlxCyIRCZ7NQeeZ/gZW7Rb0ci0bwoXHwCu96+WKjzA9lWXDaB20KovcthcOkIxaNPShj6guMLFr1ocgqvy9BXSeitrgRcR6sE8NQ0hUGnydbVYAAexwfiBHSBn3zNWKJ1P/KrJ/X6aYofe4l5VzckPUAaZlEELLB0PyEAE/JrduVZlKAASLAAAA"
 ],
 "images/activities/brics-2026-team.webp": [
  960,
  720,
  [
   480,
   800
  ],
  "data:image/webp;base64,UklGRqAAAABXRUJQVlA4IJQAAAAQBQCdASoYABIAPrVQoUwnJKMiKAqo4BaJbACdMwtv/gHnV7s6VrPw1dvVKeVoZjBAAP7traaBQlCqTc6XRoVItd6lC67k6RYJqh/q2EqQfjTmdi9qhLRhtudgCwKUFBTdIu7SLcGLQ9AY7NfmaLKXKRkXYXOTp9FubiPCyndzTitPfXbqhyToVPMiarB4SzE3gAAA"
 ],
 "images/activities/brics-2026-1.webp": [
  1440,
  2132,
  [
   480,
   800
  ],
  "data:image/webp;base64,UklGRuQAAABXRUJQVlA4INgAAAAQBQCdASoWACAAPp1CmUmlpCKhN+gAsBOJQBj8hjQVz3an1YVMTmXEHkF6BZw/bf8AAP72d4v4F7IT3t6Dz+jccW7p5sQNayIWTu1Fnyr1X0yQHidERxtpnZhB58kDG754QqT656xIBJy+w2AW44eo2QSvMqDOprvCcOoB1jd7LY+z7QGmr3yAShN18DPsxPEfshUBNPp5Mmm6QMXsFwWTbSnM7g5oRpkGAA3PNaBg6YwR0XnSe60x0xu08r2wami0j8I1UvkBpR3heBCMkZKBf4ERhPwAAAA="
 ],
 "images/activities/brics-2026-2.webp": [
  1440,
  2080,
  [
   480,
   800
  ],
  "data:image/webp;base64,UklGRuYAAABXRUJQVlA4INoAAACQBQCdASoWACAAPq1GmkmmI6IhMAwAwBWJQBkAiYhfIU7K9dGuNTQRk8P2aE3HD8hbxR+RAAD+9Vk8TJaXTGipiSWw3qcKLDXtypAH1sFnj0jqu5xnxLXIvDLlZf+nCYJsLtZCy1kUdf/Fgb7m90xU4DKZw7PhoUrMrHBXaXtY4PkwwTHKFWOeOei9t6hg6b8/iPwOZCsVq1Q25FLM67bBI2VE/LTc2/7BPSa+D936caT4ORpwJmZtx+uvZJaCEYTIcHBw2ye+4L4m+IGk6X3u8Ipqy3WiW6nwAA=="
 ],
 "images/activities/childrens-day-vr-1.webp": [
  960,
  440,
  [
   480,
   800
  ],
  "data:image/webp;base64,UklGRggBAABXRUJQVlA4IPwAAABwBQCdASogAA8APrVInkmnJCKhMAgA4BaJbACdHYBi/9kk/8Aitxh58OGMgw/+01x/pqEcAP7fYqjng1vhCTmokxKrDdtaCG/hS6cF17Gr99mgb3oCculz6j0zNyxEFwYyrNOVcZrmWvWoG5yqYOyTXqQeOJBx/1O282yfkQ5/LLR8C59lCMvlbK5ODovsQj/xl9Wea49Ymj3r4ojtbhHiwc3WO3dkd3aFqp51lFb2Qzc7Et8HEg0xAQeZ4UqluJorgAdavY09OJLfbUKyowzra4LB7aVqgoXRGl2ofAHOakCGqXX2/qSdxBZvBSmV4THyJ8X8FOsnlIXAAAA="
 ],
 "images/activities/childrens-day-vr-2.webp": [
  720,
  960,
  [
   480
  ],
  "data:image/webp;base64,UklGRnIBAABXRUJQVlA4IGYBAAAQBwCdASoYACAAPrVQokwnJKMiKAqo4BaJYwCzoPsJ/ngCaAlZnd6yLr9kDbWukXrpHJ5cmcpocP+vfYROj0GrAAD+7QvP6loke9uwkDmCtrszgbPFVvduMvzYI6b+slSedZVNX1kIkYg7jOq7PvHReNxLNqotgqKYjvosWNyNf6qTTmffJpbkOy6HXy0oN6rNRlVbng+dqZ2gV+d7AufD5Nzm3HVvGaJ+n3cBAGxL+n5jmnt+IyzbO4nwjFMz/NMXH+ry4sad9djkTTG27BvGecVfEVP5Bv5yhJswpmBlKsymRbGK2xiT4ehr2ui38RlW8rbIrz8wBSvSDglIg+p08hasTdk3AyHsps0cK4Oa8W/9nKnnwqAgDa3fhSOE2Rg0faNdUMmkitJfRe+ZXZPtg0ls1zv3zseZc0cOsDKptl+Lhq8nWMu05YIt2/NaElOtFkrIFh21aVgPyTZqUPamSXs3zUAA"
 ],
 "images/activities/childrens-day-vr-3.webp": [
  540,
  960,
  [
   480
  ],
  "data:image/webp;base64,UklGRmABAABXRUJQVlA4IFQBAADQBwCdASoSACAAPrVMoEsnJCMhsBgIAOAWiUAYoVBmN7Aje9v/2SkjXQgGr4YFDJ+DRZIfssL5KakIXznDFBMSMUXdhxnlAAD+T9Q1pU6Ia5906OTq2ZiD/DnLLWyvG+Y+UmrbPD++Z6tlC79TC1Fee2Q2EtQ7xiAGJdNEPcSeYyNo5jbEYjWCMaqbFUUoJH9lc89IqGT3bcm0oiQvtmGU7ra0Cw1YYcl7BBIeJT3blTZABMnX3NwRCJLs0AQgVvF+FcME/eouwqDY1CLxH+fJdRfvpxYNkQPJn32YpOeip7cD+AE53JDtE5k5WQl0nMGc51YTegHCMTrIUYf8ciA99jkkCfLRPvNamQREB7DZ+BjvbvEu74CF58J8iiS7TyvI/7k0b7cjGblGynjqdHrGJJwGlakEuGQwwFORQDQ+vS+17K32bNKbFm/1p7nxi1/RRAAA"
 ],
 "images/activities/china-internship-1.webp": [
  960,
  720,
  [
   480,
   800
  ],
  "data:image/webp;base64,UklGRkYBAABXRUJQVlA4IDoBAADQBgCdASogABgAPrVQn0qnJSKhsBgIAOAWiWMArDv/z+7jX8pZn7ceji5efvFUj+jQHJEbWFgVzMTgBVLVVSAA/sd7mMPW7FJyhzlymZVZnRes51TgStk95GAg1fwdORkTvlL984RrHPtdHpcuL8uv1V0ZXMEMWXNfxPAndQFUw+4mr2xMMu38Ryzkm2INPus6uslMD6fYi9q3r736pEKhFOM5qoMss+IIiQuTAWoZu7RagFUn0WWBNdggTEWDOEciD3bcDMsmXOMnqmpA9l55hilm2YeEVig7gkcHMVd2iDGBZczro4KR1685bih3L5xI+6D7s/HLH+cN3EnB/EW4PDF7ld/cQhaWt9dPd9Uo1iU6+EqmJHAJ1oc3ryFUf5RKcvo+fB3wr5hDmFJtm0z6BN70/d4wJoAAAA=="
 ],
 "images/activities/china-internship-2.webp": [
  720,
  960,
  [
   480
  ],
  "data:image/webp;base64,UklGRlgBAABXRUJQVlA4IEwBAABwBgCdASoYACAAPrVQokwnJKMiKAqo4BaJQBhTaYplDSayzKoJptTwXzZXXoQWWHoa3Rbb2l13nB+xYYAA/vGdt1QEvbpcY8EOh1M+l/bBfCAQgMfO+JfVbg/b6JfElWi09ntANOD2VQTq54MnR5u2DGIQ9f4ZF867z2M4UInpgAwMb8GZ7Ri9XB9pOKujchBoiSi40SnxsrzJSgB8uJ4kxiB+vGZjXAFezZeQdunyapuha1h5FUgENfwkdQD610T7aTQRpgVNjVeTnOKI/kSaLgzwh56ykK7n6882H6tGoncZPlqZ7N7N3FRUrTxCoCR/Jydw35NVSPK+kIxOGGwVDif/S314wboY5ahBrgfnncOxyQmnFhkvA40Whe4TpOq3Obkb7MvIp/cXK92+b66/e7WUZ90QAkQ7MAsmzxUkfJyYuts2v9+4xclAAA=="
 ],
 "images/activities/gamedev-bootcamp-1.webp": [
  960,
  720,
  [
   480,
   800
  ],
  "data:image/webp;base64,UklGRn4BAABXRUJQVlA4IHIBAABwBwCdASogABgAPrVMoEsnJCMhsBgIAOAWiUAXZBzbAGCCbAfxq1Xs+hWXPE3IJ3NEQc4eQbiz4hXhD2c8MM165IhucAD+kQ2KmbGCIChyzbPp3jmRNSGaZrcNNv3VBlaIqdDzVD3R+cPP27pFomA3GBRKPScy5u5OfeCluM4zN80WmdA9+J4aM2JoURXBFnmWFXUtgzd+b99yIGaIwdaMvxA+OsS1aQDpRXXEcslBkv1uaPb7vUxmgZYgRT8aPlkS9AKN58LhCDOy323MBTS8kU1hNKAAHxzPz61VnpHhseeL62qf/DujhnvfqMDR/8SLhnDi6wCI36lK645sP14PGiIOH+/G+B1CKYMe1uzUZVyLEbQJWymuM6sAzlI2j96+lCeUT93VEKB6+tunbjHha8v5WcnNjR3ztgRySM8sp6t8DcqgqmMdQh3ohjYxdhoLgveFQk1ZdM5Sa+wnLPc+p8BG+A1lvgzdQ/XSI4yPjgAA"
 ],
 "images/activities/gamedev-bootcamp-2.webp": [
  960,
  720,
  [
   480,
   800
  ],
  "data:image/webp;base64,UklGRk4BAABXRUJQVlA4IEIBAADQBgCdASogABgAPrVOoEsnJCMhsBgIAOAWiWwArC+QQuYgECAiwQv9MVSx+t6LSKZvvzW8tCiseSMZvqOwM4AA/k4hf09f0Cuuxr1VhIaiwRg2DhbKfgWjzC6f+UBklY+6a4CzgSyt6C94K+YvVLmKwfhIsJ8GWk1Iawog9EpQZkGC664yu4hlAjX8Q2EkmzH7eJ/305BKPx3UKNG/BBfjzsZrCI0wBiRJFdLNYTKBZmb6tBRiOqgUV4LwBAWy/kxT2lBt0HHY2Ipv3wh0XFTYDyaoc5DRRMWpqEHN/RNAvwW0MW8iRh294kUHQcQ7Lxac7W/8H2NCmwkP52NjrE2l/T63xBE0C8bb3j6lfpYXrm8SdMfY3Ce/lXl5aFQLXyl84RYF6Xe/HfUolsWFKtNo1yUe/mcVgoMNds/ieYZNqgAA"
 ],
 "images/activities/gamedev-bootcamp-3.webp": [
  960,
  720,
  [
   480,
   800
  ],
  "data:image/webp;base64,UklGRnQBAABXRUJQVlA4IGgBAACQBgCdASogABgAPq1Im0mmJKKhMAwAwBWJaADFCuOA4EA++/duvuFnt8Jf8dJMrvE65nc2Lvm5FoDRbBJQAP0kAKEmRGy90cPsyo2cBw9XTZS6qQOCpeeFNMniCr9+BdRDn6CzZRybVNptHoZIBPcKZ3jFU4uk5Kl/PktcgnPmDsPM7A3qlvO6paYOpHudqkTHyoYKKiMnoq+ZfviYaWCd5EsF8VocnYZyNPq5+E+VbA1LED/2a6TyMGiPajeaBma/m6dOcIjJ51VLwaCa+RzKEhcbWtLSQSvpnju+nrX/1cUUL82S+fWw/n5tx/H63E9edL9GWtVnoNhKwuls64qS5rMc7KKSXxixqxZk1veHgx2Bei+kALFy0XiePgm0f9x+RwZ/42CJ5uTr+gjSd1OZU6K8PG6p9fdfrFZJpMuLGk1T3zKrXFTR9/rex/UfuylFKc9w3Sim3I3EzVghyLGOySTjNWOYeAA="
 ],
 "images/activities/innovation-awards-1.webp": [
  1140,
  600,
  [
   480,
   800
  ],
  "data:image/webp;base64,UklGRhABAABXRUJQVlA4IAQBAABwBgCdASogABEAPrVKoUunJCMhsBgIAOAWiWwAnTKEdWdivAf8CYVRy3huKBewS9b7bHQIK8DRBBE9aOgAnlWNj5b/fBO6UAkmNsQHf9X/cR1iKksIXqswGc6RMn+RinR9LFiRHRtQX2sSxDSOMQ0aObkZTYMc3N+6pHpTwzkA8kxdilHN31iLSyPL4Jo4pUrbc168w3A0ihYitjku6J+FA1j/RSM0hkVremR6VZXZ/mpZbYRE3ZqxSHAKVX3L9tra1wHFX5ERt1VTlyhDHY9JQYUSSrgHNP33eSuoByQJIK7q1dM64D3n11q7EwQF7inRdBoIcWfqkoOx/1m7XnhxreAAAA=="
 ],
 "images/activities/inventors-day-1.webp": [
  960,
  720,
  [
   480,
   800
  ],
  "data:image/webp;base64,UklGRnYBAABXRUJQVlA4IGoBAABwBwCdASogABgAPq1EmkmmI6IhMAwAwBWJbACdM3a++QzuyVfZtHizQLfA8PbPvHdj97YCgf79QZSGFCsBN4DABbQPUADiWULqNO7dUVHPDqD1UOXTKxQl1wI1/z1RKkt39FnWRaAj/UJ9BuyzHkQa7+mDmzEkyUrU7fUH+0X0w/761d2tGJQG3aFtt18yOg0pJ7LMg8eyuMZwuJBetPmwfr4bPRpv+iqm8lZ8KVkehZIqJbD4bHOF+2EoctLs4vpRTilZ2c2fGkcBav05+r6M/qp6HbuhuPb62HLuffrLBfXRmv/VciZ7jjNd7j+ZCIEWd24+J+ZG1vWcu11cRFPkvZ0Y8Y+mqP8YHiCJSj/ANePwbTdeCG/q6pxg3f/VxL2joF7vht4AN1GL9TiKpU2yTWXUN2/tTkLour6HWe0t8UvvfiUpJ81NMw0VkMVpJcLKson+COyIuUf7/sy/8QE2QWq0eV6UXuAAAA=="
 ],
 "images/activities/inventors-day-2.webp": [
  720,
  960,
  [
   480
  ],
  "data:image/webp;base64,UklGRoQBAABXRUJQVlA4IHgBAADwBgCdASoYACAAPq1ImkmmJKIhMAwAwBWJbACxDQTcAjm5wEqz7gTuio20okPp6lFh4oKx33GkYHp9AQnNqCzYAP5z9yHE9J5Mn8YumZNomltAYFndONwkuQL0PYfRR7TszrAIgXBk6d80Mu6qNgsR1i53/9ZlSG95yrpsxC37nYO7mBwRK/Q7nHVjidfKekq1XTu0sKuHybUbE1Mo5Uo2SOk4OmE6fRZBqwjeH83z0f29BG44i2W2uMdfJF6s3VTvf6mLZOdKA7gcxNAGKxfELTOSmxfwXcYvw24xxzx7XxYehtTBnRRaQ9U0l2yHDpuIZJhUWfCAsWqTO4cfZAODIzB83bZ1fSDbGC70OPOA6IE51hl2ZNMia1Vc198TLLEQknMRGAmKx5yS/+QIoqb1RyGHX2Lnvmnsp2q3KGo4acu88YsOAEL8yjT/7dL6L5PxdBPYr7PXWMyjxYDg04xtgwk/fjF77tVmsrrPzpk5zMG09NpHYAAA"
 ],
 "images/activities/inventors-day-3.webp": [
  720,
  960,
  [
   480
  ],
  "data:image/webp;base64,UklGRrgBAABXRUJQVlA4IKwBAACQBgCdASoYACAAPrVMn0mnJCKhMAgA4BaJbAC7EfqngB3mZjDOqVR4U521QNvTwd3/3+BPkaXrTBFRb+YAAP4k56y+VKwioRrMq5at5szLymPVOiPf7pFJ81gm8A1LnIje02KteR7eR7+gJ3OTQkW0TQvUTftXSXLHRgq6DJ86crskMptN2dRvvngznuS8RHehHbQT9wJjjsxHGVzRj9/7wE5ovsh9PsVqgmfm0EO7Nl6YGeVFt4wPRBrtlMauXcQ7Wtixn1TgNFu+VFmf3cPu6Xy/n7sGWBCGEQUsofrubrsYY14rYcUtYYLb1K5ih8YDHP1eP4aVSIL51DBPJBw5dSg1UtT+L8yFie4D1h3jTj1Hb2kWWK5dmrVx4jZIMd0VZbi+ForH1ZlbcvsrUI9MyPvQrxN/jYjrBbZSfws7fxea35MDEnbwte/5t0b785t/VTIxxtL3pGnZM5z9+CrT6A0g034NxO9a3/7e0lT8K/0el/HNf53//qZkbcS65KFvUl/Hmx+6vyYSdW2v4q/tXrPB7AuN7zL5cFxn3wvCwRTCek22uNruPYAAAA=="
 ],
 "images/activities/roadshow-1.webp": [
  960,
  720,
  [
   480,
   800
  ],
  "data:image/webp;base64,UklGRmgBAABXRUJQVlA4IFwBAADQBwCdASogABgAPrVIoUunI6MhsBgIAOAWiWgAtRsyGVyzNvMD476rLwMPEzuRZ7xlMtvQ3A5dll+D9Jg3LGLFXlwm4hAf5AD+85m7JtG78azX5AbT9wa5vyksiFPP1R/YFgOyIRqAB4Y/3fSPzzRzczcm7RegylQrMtyF3xFZz689wlC5VnN5O86uTXNjDttxDMeKJi4ZaJ+4rYeo+4qO+SDJxpQ8Xv2qBF/OZBIii6gya2GvVh1+0JhJJfG+uo7D2kPpFU23aUV4Zx9ef5b6ebdIgm+4Jy1XLwzE4gDwfIdugzfvwrjJ6V+EjAxjOvb/icqts+W/imeiFNHaprgBuv32OG9fiiqA7zLfn9X0Nhuf9J64SPT0tk67Ek1R0Y/GqmwjKrSKM3CDVHFPNhV6IQT/bHbH2+5v+oJ879bASMrcMp4FLO5ol9K+KeDnyVEnAkitbu5DZVdQAAA="
 ],
 "images/activities/roadshow-2.webp": [
  960,
  720,
  [
   480,
   800
  ],
  "data:image/webp;base64,UklGRk4BAABXRUJQVlA4IEIBAACQBgCdASogABgAPrVQn0qnJSKhsBgIAOAWiWUAwzZsCVRNz4jogQPp6CVvpHTL5vXPHUR/D+UU/qNzJ5KAAP36L6iTtYYZWw4XdPj1bU7a6YrZcJtuWyvHF1qFnTbbODe2bbxI1ArCJWk3kpACiTQhI+Uk9BGhzJerTTIRqGVWqqMBo+eUuRTPgcL0ipLKN0KS5sLhss38SvcYls6iNgu2qhFCz6Ltrxb5HVy3Bcn4aeI4dJbZViWBx6UE2Il0XOdZarAG7hoJrQ+XFhBryX5Xn/v+JANje+UURB4WcoW+ZqiyMsJOOjT9EfQ2gMkTNZ/NSkrPyMHQysl/aO7jxnZobeA2Tu4fJgbPNkiFFwjuiyDiXlpJmZcutLJ0n1L4Dt/xk/aVr+ocXbOez3tlngf+mPub+B6r/7gxaMu2AUy/EAAA"
 ],
 "images/activities/roadshow-3.webp": [
  720,
  960,
  [
   480
  ],
  "data:image/webp;base64,UklGRkoBAABXRUJQVlA4ID4BAAAwBgCdASoYACAAPrVInEmnJCKhMAgA4BaJZAC84YxiwPyNepO4VpVdGRgpoUSUJHX7gcf8Zjv6RU9gAP7f6W19E2V35tSaYZrBblTFM0NimMsajdNYQAVnAlyyS/tOBRFW1LjnMSIFtyHvC/R/UP4Do825MUHjmc+h+G0z2Bd514SG29aetLqv5yJAsezqps02laxRgQupe6mrFWlga2S85lk9mD5yAoB/zH8Uv/6uVZv5/6/9fu0/fWK/ep/c0s6y1nnHLj4KHKNZ6BI6T/fy5PMk+wgP57BFzWi1XrCgUuaniI+8mXguFqGH14u9IE/vBZdQ69JIJuRm0igBP+Dlp1+Gw2MaUDCk8+IaKc5la5o+Pba5OpyGq1LrqfQs2CLFvA1C1eanrfX6+HHyotugj5S5brtH0phhxRAAAAA="
 ],
 "images/activities/tdcc-2024-1.webp": [
  1200,
  1200,
  [
   480,
   800
  ],
  "data:image/webp;base64,UklGRsABAABXRUJQVlA4ILQBAACwCACdASogACAAPq1GnEmmI6KhN/VYAMAViWwAnTMylR4FcskygHSbVBtArY5YGkgZ1Vl/R4MkxS8cM25ZXxZoT+tuOtEQoJHWs4UixAAA/QKXtkqIR9QIo4h2PtJwfLrq0PIsDxOMXCDat3rOXjlFoCT9l5GEEyLwT66LT9NL6QvWSI1VBzC22i5sBQuVjt64xXRAVKwogbdLm3PHL/vr0v4r8I3y7AcSzjCqv/6RBA25v9gneN/Fd3/zRYcbuMsAYHv3d2EmW5IjmEJkZdCAhzbj1RSwXKmJf5qqL0Y3xVHWV21bV5syngiPcvWS9qo592JDtuFi45v7vSSp7dxN9yC08K5dZqmdP+D2Z3rRF9eIyNFmUyV8zvJZHp6A1EdWXn/pVJkB7kkV9sy4nowHsk1JwZovEcrnNZRSEyAIwVUjCDJ4+cdYXgq7fhXPG4Im9pOezqjcqamWmcIUNn77tI0Ml0vI1L1R3oPXPuNonh654YRjDbx/MNiFliZXg6nljksoDFlhQEV+cOE/l5VK4M1g6ECJSz9KEuj1BNN5ls6431Jo2cfl/rNb4OjjP2KZAAAA"
 ],
 "images/cct-mate-1.webp": [
  1520,
  800,
  [
   480,
   800
  ],
  "data:image/webp;base64,UklGRtIAAABXRUJQVlA4IMYAAADwBACdASogABEAPrVMnkmnJCKhMAgA4BaJQAXf+LX1dKLyhgH1DqJkbqWJ6iPDYYAA/vcPRhE23lWpi3vB/RI0oYxEPys3HTS5K5qevLNmkhpWgH8No86T2bdpfl7EwD06csNRIagtq31Xh113Z+Y26qqD0KTfmSHAQHWl+9wZ/xE2R4hYZkai1VgOMfgC/EGQobt+9XmzYh6uvos8iuuEbFye7Tj2PcmHre86IvHwMqdWi6k5iuTB44yWnNH2UwGUOwAAAAA="
 ],
 "images/hanzi-lookup-1.webp": [
  1520,
  800,
  [
   480,
   800
  ],
  "data:image/webp;base64,UklGRmwAAABXRUJQVlA4IGAAAABQAwCdASogABEAPrVSoEynJKMiKAqo4BaJZwAAOob46yudAAD+9A0FsmP4SBog6nSv9ZViGy5pSbvQ6wWm0FlRRWRee11LE2MspNirh3QLY8hSwfu9MHZFtNVW2DAAAAA="
 ]
};
