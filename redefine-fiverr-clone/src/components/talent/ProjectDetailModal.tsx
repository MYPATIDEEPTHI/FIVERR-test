"use client";

import React from "react";
import ProjectDetailView from "./ProjectDetailView";
import type { ProjectDetailModalProps } from "@/types";

const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  portfolio,
  project,
  categorySlug,
  onClose,
  onChangeProject,
}) => (
  <ProjectDetailView
    portfolio={portfolio}
    project={project}
    categorySlug={categorySlug}
    variant="modal"
    onClose={onClose}
    onChangeProject={onChangeProject}
  />
);

export default ProjectDetailModal;
