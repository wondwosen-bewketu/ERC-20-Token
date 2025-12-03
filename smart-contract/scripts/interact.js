const hre = require("hardhat");
const fs = require("fs");

async function main() {
  // Load contract address from deployment.json
  const deploymentData = fs.readFileSync("./deployment.json");
  const { address } = JSON.parse(deploymentData);

  // Get signers
  const [owner, addr1] = await hre.ethers.getSigners();

  // Get the contract factory and attach to deployed address
  const MyToken = await hre.ethers.getContractFactory("MyToken");
  const myToken = MyToken.attach(address);

  console.log("=== Token Information ===");
  console.log("Name:", await myToken.name());
  console.log("Symbol:", await myToken.symbol());
  console.log("Decimals:", (await myToken.decimals()).toString());

  console.log("\n=== Balances ===");
  console.log("Owner balance:", (await myToken.balanceOf(owner.address)).toString());
  console.log("Addr1 balance:", (await myToken.balanceOf(addr1.address)).toString());

  console.log("\n=== Transfer Operation ===");
  const transferAmount = hre.ethers.utils.parseUnits("100", 18);
  const tx = await myToken.transfer(addr1.address, transferAmount);
  await tx.wait();
  console.log("Transferred 100 tokens to addr1");

  console.log("Owner balance after transfer:", (await myToken.balanceOf(owner.address)).toString());
  console.log("Addr1 balance after transfer:", (await myToken.balanceOf(addr1.address)).toString());

  console.log("\n=== Mint Operation ===");
  const mintAmount = hre.ethers.utils.parseUnits("500", 18);
  const mintTx = await myToken.connect(owner).mint(addr1.address, mintAmount);
  await mintTx.wait();
  console.log("Minted 500 tokens to addr1");

  console.log("Addr1 balance after mint:", (await myToken.balanceOf(addr1.address)).toString());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});