var tl= gsap.timeline({scrollTrigger:{
    trigger:".two",
    start:"0% 95%",
    end: "70% 60%",
    scrub:true,
    // markers:true,
}})
tl.to("#fanta",{
    top:"110%",
    left:"5%"
},orange)
tl.to("#orange",{
    top:"160%",
    left:"80%",
},orange)
tl.to("#orange2",{
top:"150%",
left:"23%"
},orange)

tl.to("#leaf",{
top:"100%",
left:"70%",
rotate:"180deg",
},orange)

tl.to("#leaf2",{
top:"120%",
rotate:"130deg",
left:"2%"
},orange)

var tl2= gsap.timeline({scrollTrigger:{
    trigger:".three",
    start:"0% 95%",
    end: "20% 50%",
    scrub:true,
    // markers:true,
}})

tl2.from(".orr1",{
    rotate:"-90deg",
    left:"-50%",
    top:"110%"
},'ca')
tl2.from("#sprite",{
    rotate:"-90deg",
    left:"-50%",
    top:"110%"
},'ca')
tl2.from(".orr2",{
    rotate:"90deg",
    left:"50%",
    top:"110%"
},'ca')

tl2.from("#coca",{
    rotate:"90deg",
    left:"50%",
    top:"110%"
},'ca')
tl2.to("#orange2",{
    left:"43%",
    top:"200%",
},'ca')

tl2.to("#fanta",{
    left:"35%",
    top:"205%",
    width:"30%"
},'ca')

