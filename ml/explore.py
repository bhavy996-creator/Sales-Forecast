import pandas as pd

df = pd.read_excel("data/Adidas US Sales Datasets.xlsx", header=4)
df = df.drop(columns=["Unnamed: 0"])

print(df.columns.tolist())
print(df.head())
print(df.info())
