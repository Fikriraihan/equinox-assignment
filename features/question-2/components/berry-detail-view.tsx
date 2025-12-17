"use client";

import React from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchBerryDetail } from "../hooks/api";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

interface BerryDetailViewProps {
  url: string;
}

export const BerryDetailView: React.FC<BerryDetailViewProps> = ({ url }) => {
  const {
    data: berry,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["berry", url],
    queryFn: () => fetchBerryDetail(url),
    enabled: !!url,
  });

  if (isLoading) {
    return (
      <Card className="mt-6">
        <CardHeader>
          <Skeleton className="h-8 w-1/3" />
          <Skeleton className="h-4 w-1/4" />
        </CardHeader>
        <CardContent className="space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
        </CardContent>
      </Card>
    );
  }

  if (isError || !berry) {
    return (
      <Card className="mt-6 border-destructive">
        <CardContent className="pt-6 text-center text-destructive">
          Failed to load berry details.
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="mt-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="capitalize text-2xl">{berry.name}</CardTitle>
          <Badge variant="outline">ID: {berry.id}</Badge>
        </div>
        <CardDescription>
          Firmness:{" "}
          <span className="font-medium text-foreground capitalize">
            {berry.firmness.name}
          </span>
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Growth Time</p>
            <p className="font-medium">{berry.growth_time} hrs</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Max Harvest</p>
            <p className="font-medium">{berry.max_harvest}</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Size</p>
            <p className="font-medium">{berry.size} mm</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Smoothness</p>
            <p className="font-medium">{berry.smoothness}</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Soil Dryness</p>
            <p className="font-medium">{berry.soil_dryness}</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Natural Gift Power</p>
            <p className="font-medium">{berry.natural_gift_power}</p>
          </div>
        </div>

        <div className="mt-6">
          <p className="mb-2 text-sm font-medium text-muted-foreground">
            Flavors
          </p>
          <div className="flex flex-wrap gap-2">
            {berry.flavors.map((f) => (
              <Badge
                key={f.flavor.name}
                variant={f.potency > 0 ? "default" : "secondary"}
                className="capitalize"
              >
                {f.flavor.name} {f.potency > 0 && `(${f.potency})`}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
