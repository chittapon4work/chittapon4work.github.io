// For each picture: [width, height, smaller copies (name-480.webp, name-800.webp), tiny blurred stand-in].
// A picture that is not listed here still works, it is just loaded as it is.
window.IMAGE_SIZES = {
 "images/thaihouse-vr-1.webp": [
  1280,
  960,
  [
   480,
   800
  ],
  "data:image/webp;base64,UklGRhQBAABXRUJQVlA4IAgBAABwBgCdASoYABIAPrVQoUwnJKMiKAqo4BaJYwCuPKvIBLABHrG9Ug63+MD8X4aRxOMmh6qEfmq2UMGQEgAA8plhHj4mRkOT0qBkyFe+kgQYSQVdzl+A4xFZ1gn+yQxbDIm2ueKPrzc19OaBjdySEQAkWNpAo9CLodV2gOHdNjGXCXXyRu6g6c9x+pF0jCf3yVJlyJh2Ziil/D3x2dTNYKfKC/7d8vvsezFjeUvVQO6dTaA17Fbx5Z6KgDdNJg38oRge6hX+JRrDQhQEkkqYc99xUGwaAoizB9GCAQhuPwE2JC1kUJE4z3r6zfHf3IaQBZbEzfXr3p1fluiKPQpsyZGKZllwlwflyAA="
 ],
 "images/thaihouse-vr-2.webp": [
  1706,
  960,
  [
   480,
   800
  ],
  "data:image/webp;base64,UklGRsgAAABXRUJQVlA4ILwAAADwBACdASoYAA4APrVInkmnJCKhMAgA4BaJZQCpE8AqQPdchqv5qpnujLFba1T8JCAA/vBI1cnLjMJ25SsPXf5ZvenVmcepKTYYd1LtM7oQQouGPokvVtcNwTJLlcaKCrUlVKGiyxOkRCIZcmmbzCozebCgsx6MHbEmy66ITRBcgNyzhatc5zJT9T/rL0DwTemzX02VvgRhsagDRHNTQdQV1gfsbal+KeK1arLSOTmAPUPuZP5fIhYpISAAAA=="
 ],
 "images/thaihouse-vr-3.webp": [
  1706,
  960,
  [
   480,
   800
  ],
  "data:image/webp;base64,UklGRuIAAABXRUJQVlA4INYAAACQBACdASoYAA4APrVInkmnJCKhMAgA4BaJYwCpFDfJ/i1vj8TIZUhbzC/aIQAA/urz2wd4fz4laDuhtm6mbTZvcKIDzXGy0NJMTpMj2qUWHNAqsiNsoWNUndMLBQ5/3M//PT5BS1tNHdw9fXx2Giq8qcIok+XeYS/jriSCR88BVR+zGGRMlUg2oRyDz97vnoVJhaIeU3YQW0AYdvwKD/dVpnwZCmD3mTG/iG/m9FKbdSdxLaGIzEtT0LwUE/naGAP34gQuZTgAR9ac3DXASxWFpcJ+m0AA"
 ],
 "images/thaihouse-vr-4.webp": [
  1280,
  960,
  [
   480,
   800
  ],
  "data:image/webp;base64,UklGRuwAAABXRUJQVlA4IOAAAADQBQCdASoYABIAPrVSn0ynJKKiKAqo4BaJYwC7K2rJdrIRzkIINRwVTvcsqrnoV1hZlcdTnZoAAP58epj5QwW6WA6pHcDDKv0/DRrQR/tCStwXJwxiEN9eaM2ocmMVoogo1utfb4crBmTYfwOAsUXnX6BTr961+mskAku85V4fynl9zPPC2NFAPGE7jNV5Pyr6RmDMuedx+YXZ040vQ+nqxL636Ex2U2K2xFvkpuh0Ra3qLP2D+OriSKSR8cMmyGKuGXXm7kDliu57P5+yj5xSbX2SDwaNf3YtCFcYt3c8AA=="
 ],
 "images/thaihouse-vr-5.webp": [
  1706,
  960,
  [
   480,
   800
  ],
  "data:image/webp;base64,UklGRvIAAABXRUJQVlA4IOYAAACwBACdASoYAA4APrVInkmnJCKhMAgA4BaJQBOj+AQVoxefdWez49HvqXDRGOYAAP7rw3VRI/Uln7mSxaPNX1JiVrSMjieFekZyXDymWNXmVM6myJXfPCBuMF9FtBwGivojAVlu+Y/lav69rbqTQFH2rxMVwRWmUJZkbJcI5cw4uSjjtj+fXJrhmdac1FZa8PPwhaX84nuKsXSTgCFFkuuEx1XDwT1xzYeG1EOB36z9Co2ed1bDfIpV/+TD8Ok/92+6A2PbgmP819H3hBNgg//lHA6vz/I9ZpEILnn6eJbEu6pwSgAAAA=="
 ],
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
  "data:image/webp;base64,UklGRoQBAABXRUJQVlA4IHgBAABQBwCdASoYACAAPrVIoEunI6MhsBgIAOAWiWMAs5H/6lAxANJ9M+8lzFrJol6z1ePKYrRVO8H/MbC68lFrLnMC4ZsAAP7tC8/SsJO07YoirkXvXGIgLG6zkjbbI74EYjvA/LPRpL4Xw8hm/AftUIRG6LJyq581+uDfBiEO8Ll0kO55vCi/f5zlh4c9fPj0BQz1KyfCpQkYllW4VswbXpZa0Xmh4kHdWuyF/mxd7i3y+JFeaWWL85xkafr9+cVjvtK8PGXTfvxuUxpAuQL1dn/HyGjfsMzZKtnAnIq/0SF517n8vjpNtXYbfG06S6lvyY19p6oMTAIgf++IjCKa9LKYxEmu3nKS5Jl3NHzlfemWXF85NbSLmWByaWSEy3ZdGOQJ+CWiAwC/Ubh0V4PghqC9f0VLEg2prpYF7Edzkrpb+q2Lj/fp58y5oodYGVSDLMXDWo6J/MQjo5/C372cng6yZv+obc2MrEetz9Qbz2mLJU1IS1E0AAAA"
 ],
 "images/activities/childrens-day-vr-3.webp": [
  540,
  960,
  [
   480
  ],
  "data:image/webp;base64,UklGRmoBAABXRUJQVlA4IF4BAABQBwCdASoSACAAPrVMoEsnJCMhsBgIAOAWiWIAxQqDLLGBG97f/G8+Xw6OA38OmB0CO53RvpKA8SZJXjCVt8P5JZ5QAP5P1DWlTohrg3To5OrUHIP8Oax5f5xUGfnClQqyYYE5o5PRLkanzNwyKlVKpr4ZJn+VbaeH9z4C3ENfEVYU4wTLuhxUfJTeE/0cj0EVxNjuFn5siZFgEK4c93TGpEBykfAyfFHbgcu9ykifp40JRy/vELvXnEVkPmHQbfVl1m5oW74pUYLOs0iMUU6YobBX55pbXBYshP+oGv04FDqwQm8GtUGf3i5Grwj5LkhzLprbaWBPRzEC85tv62lVA4PdpivIB2Lt77UZcZG9o5LBS1eKYWLR9+eR+SUhJKBQHOFB346MTHNwZOAvGOHldN7ReJ/Am4AAxwsnEmFM8HR9AOB3io6RYvPIrmVy8iuLOzWka+58aEr7nwAAAA=="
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
  540,
  600,
  [
   480
  ],
  "data:image/webp;base64,UklGRvYBAABXRUJQVlA4IOoBAAAQCgCdASodACAAPrVOm0mnJKIhMBgMAOAWiWwAnTKEcCaDOBBgNtLz0emjby7MdNobCDDA86e+RvZ1BN0ALVyrwtTwos2VP/K2an9GlB9pYOVbYo3TESdGAAD+rwW0EF5JhXmdSLf8lkl49nDwZc6fMTLZ3m94973EtCgbSfvyj9tJG/s8pDc0J90s4NY5PxdxVt2Z6dG1IX/8L4ZCI256bBKYDg8V8qK/+AJYJJeuEoZ8XTWMkmnw2H3SDzRLB+865+cio+dM7lwBNZRsRxAGv3XGmOBlauHrNAbO44Zb4C7KeQN/6Hy3kG0F/2Hwm/C3+gMd2aMDuk+XENamvl99OrNuHURt3BbBBWOThPbSFdKMQ2m8Lx6gGoDE1fqIX0nH5zbUDOtyX+8G4Ne1UXpim1G5lnrQtrJYC3VQUa+ARnrKMXcaMP2LJz+SUqSPmdVQKov+Sf3PKCNfD64lvVjTp7seo3+73OdrlHWpW8Q08PPLXi1OfuwTZmEOX3hjhcPMbL8FcBh2TDd2FmYlnVNiZR/8lw9WTUKM6yD3vepdWO9n5KxX7j7uwBkshhfbnzzIufTQuN/nquXL42Gp0ifnqhTPmo4MNPbr6APhTOhltPStfEDNgaqtsYdWXIn8//k7UxKVTiRrAAAA"
 ],
 "images/activities/inventors-day-1.webp": [
  960,
  720,
  [
   480,
   800
  ],
  "data:image/webp;base64,UklGRoYBAABXRUJQVlA4IHoBAADQBgCdASogABgAPq1EmkmmI6IhMAwAwBWJbACdL8ZAJYEBY6G3g+6goMftsXwdFod+xoFQNIU5Ws2XXS+E3VAA4llC6kyvjn5NtU6NjOKG+X1dAGKdJHww0pRTk4WGPBP9eoXhbuyIM9gnfSwyyOmwrsuGbANxVD6YvwLDKI3OuAXbAxMq5fOLKLN7DQi7PsuGKZj0vHRP88BKtYvbWP5A9pZ/+8nbVeNMqbMmF1sJs1ohmsfKEA8xPEuUrEHo/LIn63akv28A/+O2yPz8mAHlidI4yzi5T3iqhbM4IBkoUd2u9ydF8z0NqXX2CC0f1WzuEwqzk6EdPFlpfGuQ/WZTst7a/DWDtOyz9xoFgY2EeI9nUe3FQ37GIUeuDl8G03Xgh7Zhji0J7t0xyx2hp9FzOqg6Jzg1wAv2QURCubjH0N/TajrbTY9+qtzyGE2sh/+GbbYl8+AAP5ZDEF8VAeJZ/lhYzh5zIv24qZ7N8RP8QE2QznmwLBKk4AA="
 ],
 "images/activities/inventors-day-2.webp": [
  720,
  960,
  [
   480
  ],
  "data:image/webp;base64,UklGRqQBAABXRUJQVlA4IJgBAAAQBwCdASoYACAAPrVGm0mnI6IhMAgA4BaJbACxFKsbo0YMjN/AlWfbwdOWAKQj6tY7pCEIFFwur8T/JtsqKIsnAAD+dQGNupwLUNklFOlLAe0z5F40qfMo+BazZu4H/nj60p4fuVjlydawgQ91+rNcokK/fW7KqY/sf/Es86C0XNY/yw3CgLPSvypBZeNp6bvwdnP/5yFOLGi6rjY71EO9dCNSd2Qw7dEpjT0f13380K5V9D1a2rwK/uO98fa18PeKZsWn9Ol+7Z3nq4Hdr073+puKmp9uyf4t5fJij3IJZ5Q9VJI849mLlFk38oApsFcvrXqgREtKTRRa5R33IdExVV6spt5UfkAxpTN1LUuwCbY7RujckFikenrTL80kjdZhckANCZfEgWqhUFBxQmJG5C8WGtN9uRGSvTgYBlsdQg/nrIvVW4r/yD1XtpZgL5z7+bnhPRr2d1vJvm2Ab0q7Zv+/+im6Yf/098/65T9tP6ZSXWc8DGqWkW49m4DmdFfhoPrfgVOEJLbMLLvXx9U97ONZCrBgYAA="
 ],
 "images/activities/inventors-day-3.webp": [
  720,
  960,
  [
   480
  ],
  "data:image/webp;base64,UklGRsABAABXRUJQVlA4ILQBAAAQBwCdASoYACAAPrVInkmnJCKhMAgA4BaJbAC7EfqpGYiBHAhIOVC/wPKWY7mlIBql0CfLQm+2T7ZVqa6Z1s+V8AD+I6OReR2MioFCDc5YASjOA3cxsMwXrHtq5l1NhJON2NAafK5p8C/FKVImfKr2GvhP7DR45KMyIXSLYT/htt5YlVxalKKwlMYOzqN988EkrPW7/nte+o75ygY9S1kDglB4gSzOj5ghl/tye6qWjQ7Xa+EnWBFNZAwnbjCj0YCLR2s+PtWvH4LJPhwgQ+qcBot3yosz+7h93S+X8/dhKxWAor4QugbnOgcZ07k8d+v25KGbkwHm19+ZF/IpikNjlRQiJ69XKUJo+jyFfsVWjmkFRCqEZ74qkSlh0Xeks5+BC0/hGzZSSs+/mMs5ripcCccqzwwExQgjsg9MsYjKFgchkJSx6RebflJ1LNxsyKngNIGf82zj7l4bPKEpNIX4Ij5cvYGY/rzgS4ERUw2C2lbv/967t71A8R23sSf/xi/S//Ov5+yrqhS5n5/0BuNxxYiNrjGo4T+1eolYJk3vnUfC8A6wtt22uMpSLeu0lV+Be4AA"
 ],
 "images/activities/roadshow-1.webp": [
  960,
  720,
  [
   480,
   800
  ],
  "data:image/webp;base64,UklGRnABAABXRUJQVlA4IGQBAADwBwCdASogABgAPrVMoEsnJCMhsBgIAOAWiWoAtRqCWLSzpvME+BYAoGLcCzA4ICc63iAShF62EqiELoKt5raTxmkMBbq6vtAA/vH8J4YB+myyFt6n7f94IIcNTw6PxH0U12xDf4RW8c1Bt8U05SsXdMIXuSkYeEEOrYHObzo3geAPV7b6WWmK/d08abXNroJzErtEqR5sHgVG3hfgF9RHYnnsx5zvMgLXx8Ffeq6hjf807zexPIyIhoYCaIa+duUomJCHk2jZFkkDhL2kpgJdPzbpG/6uxTUF7+QA4npkgskgfSS4C2kO5wd9a3ah0rXT9m00IF+WLNaezV/cklJRGQShYbPVmniAHe/HY6qGbMzlHXtGmuajeTa8ZKlgdO7c7q2QxfsrSLzgBontXxhtlMDMVTsHO30WLlQA4I5Ywv5zleeK1ZDBV6e+A24VF1LU6YvKwTDwVVpqdI0ftjUtP94AAA=="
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
  "data:image/webp;base64,UklGRlYBAABXRUJQVlA4IEoBAABwBgCdASoYACAAPrVInEmnJCKhMAgA4BaJZAC7Ad0kY80BD9JOvcM393+s0YBOdQ8naRHekL+SAOzwp8IA/t/pZcrLnS87zKXUJ66zn61beNBQtfZaM7qG6DSi/78gangqYxBirkTVWUVFUG1xQNCXBxIQ4g+A2kprZZXZ1Hu+m4Eu7JPzi7m8Tt50dDFdTHqmH9vWZAZ9t2XwFoGGhHdzuT6znL/D8JL2QgnRhsvPnPz2O77//LlWb+f+v/X7tP31iv3qf6dImT+VcOoGTnANUqHFmazKaPPeLIIHRfJJV9GONUTTv2RO1obFcLOtFfQhw5dFiiJWds3D25brAOqzCpNH1SlYqVQBKkfUjdFID3bQidzrOlGcB8Jp8TawKdojdHAAoJMYPlax5WzZ5OFX1NzGBn4gZz+/ZFmThFDlqFuV1THHYbwAAAA="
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
