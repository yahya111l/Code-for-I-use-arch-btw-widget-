{
  "always_run_in_app" : false,
  "icon" : {
    "color" : "yellow",
    "glyph" : "magic"
  },
  "name" : "I use arch btw ",
  "script" : "let widget = new ListWidget()\nwidget.backgroundColor = Color.black()\n\n\/\/ Arch Linux ASCII Logo\nlet archLogo = [\n\"                   -`\",\n\"                  .o+`\",\n\"                 `ooo\/\",\n\"                `+oooo:\",\n\"               `+oooooo:\",\n\"               -+oooooo+:\",\n\"             `\/:-:++oooo+:\",\n\"            `\/++++\/+++++++:\",\n\"           `\/++++++++++++++:\",\n\"          `\/+++ooooooooooooo\/\",\n\"         .\/ooosssso++osssssso+`\",\n\"        .oossssso-````\/osssss::\",\n\"       -osssssso.      :ssssssso.\",\n\"      :osssssss\/        osssso+++.\",\n\"     \/ossssssss\/        +ssssooo\/-\",\n\"   `\/ossssso+\/:-        -:\/+osssso+-\",\n\"  `+sso+:-`                 `.-\/+oso:\",\n\" `++:.                           `-\/+\/\",\n\" .`                                 `\"\n]\n\nlet hStack = widget.addStack()\nhStack.layoutHorizontally()\nhStack.centerAlignContent()\nhStack.addSpacer(5) \nlet logoStack = hStack.addStack()\nlogoStack.layoutVertically()\nfor (line of archLogo) {\n  let t = logoStack.addText(line)\n  t.font = new Font(\"Menlo\", 5)\n  t.textColor = Color.cyan()\n}\nhStack.addSpacer(10)\nlet infoStack = hStack.addStack()\ninfoStack.layoutVertically()\ninfoStack.spacing = 2\ninfoStack.centerAlignContent()\nlet device = Device.model()\nlet system = Device.systemName() + \" \" + Device.systemVersion()\nlet battery = Math.floor(Device.batteryLevel() * 100) + \"%\"\n\n\/\/you can change I use arch btw from here\nlet t1 = infoStack.addText(`Device: ${device}`)\nt1.font = Font.systemFont(12)\n\nlet t2 = infoStack.addText(`OS: ${system}`)\nt2.font = Font.systemFont(12)\n\nlet t3 = infoStack.addText(`Battery: ${battery}`)\nt3.font = Font.systemFont(12)\n\nlet t4 = infoStack.addText(`i use arch btw`)\nt4.font = Font.boldSystemFont(12)\nhStack.addSpacer()\nScript.setWidget(widget)\nScript.complete()\nwidget.presentMedium()",
  "share_sheet_inputs" : [

  ]
}