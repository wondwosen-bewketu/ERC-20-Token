const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("MyToken", function () {
  let myToken;
  let owner;
  let addr1;
  let addr2;

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();
    const MyToken = await ethers.getContractFactory("MyToken");
    myToken = await MyToken.deploy();
    await myToken.deployed();
  });

  it("Should deploy with correct name and symbol", async function () {
    expect(await myToken.name()).to.equal("MyToken");
    expect(await myToken.symbol()).to.equal("MTK");
  });

  it("Should assign the total supply of tokens to the owner", async function () {
    const ownerBalance = await myToken.balanceOf(owner.address);
    const totalSupply = await myToken.totalSupply();
    expect(totalSupply).to.equal(ownerBalance);
  });

  it("Should have correct initial supply of 1000 tokens", async function () {
    const totalSupply = await myToken.totalSupply();
    expect(ethers.utils.formatEther(totalSupply)).to.equal("1000.0");
  });

  it("Should transfer tokens between accounts", async function () {
    // Transfer 100 tokens from owner to addr1
    await myToken.transfer(addr1.address, ethers.utils.parseEther("100"));
    const addr1Balance = await myToken.balanceOf(addr1.address);
    expect(ethers.utils.formatEther(addr1Balance)).to.equal("100.0");

    // Transfer 50 tokens from addr1 to addr2
    await myToken.connect(addr1).transfer(addr2.address, ethers.utils.parseEther("50"));
    const addr2Balance = await myToken.balanceOf(addr2.address);
    expect(ethers.utils.formatEther(addr2Balance)).to.equal("50.0");
  });

  it("Should fail to transfer tokens when sender has insufficient balance", async function () {
    const initialOwnerBalance = await myToken.balanceOf(owner.address);
    
    // Try to transfer more tokens than available
    await expect(myToken.transfer(addr1.address, initialOwnerBalance.add(1)))
      .to.be.reverted;
  });

  it("Should allow owner to mint new tokens", async function () {
    const initialSupply = await myToken.totalSupply();
    await myToken.mint(addr1.address, ethers.utils.parseEther("500"));
    const finalSupply = await myToken.totalSupply();
    expect(finalSupply).to.equal(initialSupply.add(ethers.utils.parseEther("500")));
    
    const addr1Balance = await myToken.balanceOf(addr1.address);
    expect(ethers.utils.formatEther(addr1Balance)).to.equal("500.0");
  });

  it("Should prevent non-owners from minting new tokens", async function () {
    await expect(myToken.connect(addr1).mint(addr2.address, ethers.utils.parseEther("500")))
      .to.be.reverted;
  });
});