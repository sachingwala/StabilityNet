async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying with:", deployer.address);

  const validators = [
    deployer.address // you as validator (add more later)
  ];

  const AidPool = await ethers.getContractFactory("AidPool");
  const aidPool = await AidPool.deploy(validators);

  await aidPool.waitForDeployment();

  console.log("AidPool deployed to:", await aidPool.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
